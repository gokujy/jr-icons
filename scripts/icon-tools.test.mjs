import { describe, expect, it } from 'vitest';

import {
  findDuplicateNames,
  findDuplicatePathData,
  iconNamePattern,
  validateSvgSource,
} from './icon-tools.mjs';

const validSvg =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 2 8 8"/></svg>';

describe('icon source tooling', () => {
  it('checks icon naming conventions', () => {
    expect(iconNamePattern.test('chevron-left')).toBe(true);
    expect(iconNamePattern.test('ChevronLeft')).toBe(false);
  });

  it('detects duplicate icon names', () => {
    expect(findDuplicateNames([{ name: 'home' }, { name: 'home' }])).toEqual(['home']);
  });

  it('detects duplicate SVG path data', () => {
    const duplicates = findDuplicatePathData([
      { name: 'first', source: '<path d="M1 1"/>' },
      { name: 'second', source: '<path d="M1 1"/>' },
    ]);
    expect(duplicates[0].icons).toEqual(['first', 'second']);
  });

  it('rejects unsafe or invalid SVG input', () => {
    expect(validateSvgSource(validSvg, 'valid-name.svg')).toEqual([]);
    expect(
      validateSvgSource(validSvg.replace('</svg>', '<script>alert(1)</script></svg>')),
    ).toContain('contains a forbidden element or attribute');
    expect(validateSvgSource(validSvg.replace('currentColor', '#000'))).toContain(
      'root stroke must be "currentColor"',
    );
  });
});
