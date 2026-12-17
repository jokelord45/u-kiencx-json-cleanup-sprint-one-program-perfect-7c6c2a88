import fs from 'node:fs';

// The entry text is the source of a Node.js 22 program solving the JSON
// cleanup task: read a JSON array of records from stdin, keep the first
// record for each id, sort by ascending numeric id, write the JSON array
// to stdout with every field preserved.
const program = `import { readFileSync } from 'node:fs';

// Read the whole input: a JSON array of records, each with a numeric id.
const records = JSON.parse(readFileSync(0, 'utf8'));

// One pass: keep the first record seen for each id, drop later duplicates.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Sort by numeric value: negatives and large safe integers order by value,
// not as strings. Comparing directly (rather than subtracting) stays exact
// even between ids near the safe-integer extremes. Then write exactly the
// resulting JSON array, nothing else.
const byId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
const sorted = [...firstById.values()].sort(byId);
process.stdout.write(JSON.stringify(sorted));
`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', program);
fs.chmodSync('/output/entry.txt', 0o644);
