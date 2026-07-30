import { validateIconSet } from './icon-tools.mjs';

const { icons, errors } = await validateIconSet();
if (errors.length > 0) {
  console.error(errors.map((error) => `- ${error}`).join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Validated ${icons.length} original SVG icons.`);
}
