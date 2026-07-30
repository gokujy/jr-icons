import type { AccessibleSvgAttributes, AccessibleSvgOptions } from './types.js';

/** Produces accessible, keyboard-neutral SVG attributes. */
export function getAccessibleSvgAttributes(
  options: AccessibleSvgOptions = {},
): AccessibleSvgAttributes {
  const label = options.label?.trim() || options.title?.trim();
  const decorative = options.decorative ?? !label;
  return {
    'aria-hidden': decorative ? 'true' : undefined,
    'aria-label': decorative ? undefined : label,
    focusable: 'false',
    role: decorative ? undefined : 'img',
  };
}
