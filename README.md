# P. melonis genome portal

A web portal for browsing and searching the genomes of three *Phytophthora melonis* strains
(CPHST BL23, Pmelo_OSU-2014 and MCC 9865 WB). It is a Next.js application backed by a MySQL
database in the GAL schema, and it is the web front end that
[galEupy](https://github.com/computational-genomics-lab/galEupy) installs and configures.

What it offers:

- genome and scaffold statistics for each strain, with charts
- gene search by gene ID, gene name, genome location, primary annotation, protein domain, COG,
  KEGG, KEGG orthology and gene cluster
- a JBrowse 2 genome browser
- sequence tools: BLAST, pairwise alignment (bl2seq), subsequence extraction, EMBOSS translation,
  position-specific scoring matrices and dipeptide frequencies
- downloads of the genome files

## Requirements

- Node.js 18 or newer and npm
- MySQL with the genome database loaded (galEupy does this)
- legacy NCBI BLAST (`blastall`, `bl2seq`), EMBOSS (`transeq`) and Perl on the server's `PATH`,
  for the sequence tools

## Setup

The quickest route is galEupy's installer. It clones this repository, writes the database settings,
builds the JBrowse configuration and starts the app:

```bash
bash modify_nextjs_app.sh      # run from a galEupy checkout; see its README
```

To set it up by hand:

```bash
git clone https://github.com/computational-genomics-lab/P_melonis_web_app
cd P_melonis_web_app
npm install
cp .env.example .env.local     # then fill in DB_HOST, DB_USER, DB_PASSWORD, DB_NAME
npm run dev                    # http://localhost:3001
```

For production, run `npm run build` and then `npm start`.

Some data is not in the repository and has to be provided on the server:

| What | Where |
|---|---|
| genome files offered for download | `public/genomes/` |
| BLAST databases, one per organism | `pages/components/BLAST_DATA/BLASTN_DATA/` |
| JBrowse 2 configuration | `pages/components/visualization/config.json` |

## Layout

- `pages/` holds the pages and navigation.
- `pages/api/` holds the server routes: database queries (`querypage_calls/`, `statistics_calls/`)
  and the sequence tools (`analysis_tools/`, with their Perl helper scripts in `scripts/`).
- `pages/components/` holds the React components for queries, plots, the analysis tools and the
  genome browser.

## Credits

Developed at the Computational Genomics Lab, CSIR-Indian Institute of Chemical Biology, Kolkata.
