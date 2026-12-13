// Next 16.5.1's static export writes segment prefetch files nested on Windows
// (out/work/__next.work/__PAGE__.txt), but the client router requests the dotted
// name (out/work/__next.work.__PAGE__.txt). Plain static hosts then 404 every
// prefetch. Copy each nested file to the dotted sibling path; originals are kept.
import { copyFile, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'out');

async function filesUnder(dir, parts = []) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      found.push(...(await filesUnder(join(dir, entry.name), [...parts, entry.name])));
    } else {
      found.push({ path: join(dir, entry.name), parts: [...parts, entry.name] });
    }
  }
  return found;
}

let copied = 0;

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = join(dir, entry.name);
    if (entry.name.startsWith('__next.')) {
      for (const file of await filesUnder(full)) {
        await copyFile(file.path, join(dir, `${entry.name}.${file.parts.join('.')}`));
        copied += 1;
      }
    } else if (entry.name !== '_next') {
      await walk(full);
    }
  }
}

await walk(outDir);
console.log(`flatten-segments: wrote ${copied} dotted segment file(s)`);
