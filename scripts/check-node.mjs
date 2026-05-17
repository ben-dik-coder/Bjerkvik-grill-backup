#!/usr/bin/env node
/** Next 15.x CLI feiler ofte på Node 24+ med: `TypeError: _semver.default.satisfies is not a function` */
const major = Number(String(process.versions.node).split(".")[0]);
if (major >= 24) {
  console.error(`
✖ Du bruker Node ${process.version}. Next.js 15 starter ikke med Node 24 — du får feilen «semver.satisfies is not a function».

  Løsning: bruk Node 22 LTS (prosjektet har .nvmrc med «22»):
    nvm install 22 && nvm use    # deretter: npm install && npm run dev

  Eller last ned Node 22 fra https://nodejs.org (LTS), start Terminal på nytt, og kjør npm run dev igjen.
`);
  process.exit(1);
}
