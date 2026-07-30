import { cp, readdir } from 'node:fs/promises';
import path from 'node:path';

const sourceDirectory = '.angular-build';
const outputDirectory = 'dist';

for (const entry of await readdir(sourceDirectory, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith('.d.ts')) continue;
  const source = path.join(entry.parentPath, entry.name);
  const relative = path.relative(sourceDirectory, source);
  await cp(source, path.join(outputDirectory, relative));
}
