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
 
  const { sequence1, sequence2 } = req.query;
 
  // --- FIX 1: per-request unique filenames ---
  const reqId = randomUUID();
  const fastaFilePath1 = `temp_seq1_${reqId}.fasta`;
  const fastaFilePath2 = `temp_seq2_${reqId}.fasta`;
  const outputFilePath = `blast_pairwise_${reqId}.txt`;
 
  try {
    fs.writeFileSync(fastaFilePath1, `>UserSequence1\n${sequence1}\n`);
    fs.writeFileSync(fastaFilePath2, `>UserSequence2\n${sequence2}\n`);
 
    await new Promise((resolve, reject) => {
      const proc = spawn('bl2seq', [
        '-p', 'blastn',
        '-i', fastaFilePath1,
        '-j', fastaFilePath2,
        '-o', outputFilePath,
      ]);
 
      // --- FIX 2: error and close funnel into reject/resolve, not res ---
      proc.on('error', reject);
 
      proc.on('close', (code) => {
        if (code === 0) resolve();
        else reject(new Error(`bl2seq exited with code ${code}`));
      });
    });
 
    const results = fs.readFileSync(outputFilePath, 'utf-8');
    res.status(200).json({ results });
 
  } catch (error) {
    console.error('Pairwise BLAST handler error:', error);
    if (!res.headersSent) {
      res.status(500).json({ error: 'An error occurred while running pairwise BLAST' });
    }
  } finally {
    // --- FIX 3: guaranteed cleanup ---
    cleanup(fastaFilePath1, fastaFilePath2, outputFilePath);
  }
}

