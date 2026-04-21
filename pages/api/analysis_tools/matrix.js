import { spawn } from 'child_process';
import fs from 'fs';
import { randomUUID } from 'crypto';
 
function cleanup(...files) {
  for (const f of files) {
    try { fs.unlinkSync(f); } catch { /* already gone or never created */ }
  }
}
 
export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end();
 
  const { sequence, type } = req.query;
 
  // --- FIX 1: per-request unique filenames ---
  const reqId = randomUUID();
  const fastaFilePath = `temp_${reqId}.fasta`;
  const outputFilePath = `matrix_results_${reqId}.txt`;
 
  try {
    fs.writeFileSync(fastaFilePath, `>UserSequence\n${sequence}\n`);
 
    await new Promise((resolve, reject) => {
      const proc = spawn('perl', [
        'pages/api/analysis_tools/scripts/pssm2.pl',
        fastaFilePath,
        type,
        outputFilePath,
      ]);
 
      // --- FIX 2: error and close funnel into reject/resolve, not res ---
      proc.on('error', reject);
 
      proc.on('close', (code) => {
        if (code === 0) resolve();
        else reject(new Error(`Matrix script exited with code ${code}`));
      });
    });
 
    const results = fs.readFileSync(outputFilePath, 'utf-8');
    res.status(200).json({ results });
 
  } catch (error) {
    console.error('Matrix handler error:', error);
    if (!res.headersSent) {
      res.status(500).json({ error: 'An error occurred while running matrix analysis' });
    }
  } finally {
    // --- FIX 3: guaranteed cleanup ---
    cleanup(fastaFilePath, outputFilePath);
  }
}
