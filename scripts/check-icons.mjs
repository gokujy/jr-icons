import { generate } from './generate-icons.mjs';
import { validateIconSet } from './icon-tools.mjs';

const { icons, errors } = await validateIconSet();
if (errors.length > 0) {
  console.error(errors.map((error) => `- ${error}`).join('\n'));
  process.exitCode = 1;
} else {
  const stale = await generate({ check: true });
  if (stale.length > 0) {
    console.error(`Generated files are stale:\n${stale.map((file) => `- ${file}`).join('\n')}`);
    process.exitCode = 1;
  } else {
    console.log(
      `Checked ${icons.length} icons: sources valid, unique, named correctly, and generated output current.`,
    );
  }
}
