import {
  escapeSvgValue,
  getIcon,
  hasIcon,
  iconMetadata,
  iconNames,
  iconToSvg,
  listIconNames,
  searchIcons,
  userIcon,
  validateIconDefinition,
} from './index.js';

describe('core icon API', () => {
  it('validates an icon definition', () => {
    expect(validateIconDefinition(userIcon)).toEqual({ valid: true, errors: [] });
    expect(validateIconDefinition({ ...userIcon, name: 'Not Valid' }).valid).toBe(false);
  });

  it('looks up icons without throwing for unknown names', () => {
    expect(getIcon('user')).toBe(userIcon);
    expect(hasIcon('settings')).toBe(true);
    expect(hasIcon('missing')).toBe(false);
    expect(getIcon('missing')).toBeUndefined();
  });

  it('uses one generated icon-name source of truth', () => {
    expect(listIconNames()).toBe(iconNames);
    expect(iconNames).toHaveLength(Object.keys(iconMetadata).length);
    expect(iconNames).toEqual(
      expect.arrayContaining(['accessibility', 'mic', 'save', 'table', 'volume-2']),
    );
    expect(new Set(iconNames).size).toBe(iconNames.length);
  });

  it('searches by name, category, and tags', () => {
    expect(searchIcons('profile').map((icon) => icon.name)).toContain('user');
    expect(searchIcons({ category: 'people' }).map((icon) => icon.name)).toEqual(
      expect.arrayContaining(['accessibility', 'user', 'users']),
    );
    expect(searchIcons({ tags: ['configure'] }).map((icon) => icon.name)).toEqual(['settings']);
  });

  it('serializes safe accessible SVG without browser APIs', () => {
    const svg = iconToSvg(userIcon, {
      label: 'Account',
      size: 32,
      color: 'rebeccapurple',
      strokeWidth: 1.5,
    });
    expect(svg).toContain('width="32"');
    expect(svg).toContain('height="32"');
    expect(svg).toContain('stroke="rebeccapurple"');
    expect(svg).toContain('stroke-width="1.5"');
    expect(svg).toContain('aria-label="Account"');
    expect(svg).toContain('role="img"');
    expect(svg).not.toContain('[object Object]');
  });

  it('escapes unsafe XML attribute values', () => {
    expect(escapeSvgValue(`"&'<script>`)).toBe('&quot;&amp;&apos;&lt;script&gt;');
    expect(iconToSvg(userIcon, { label: `A "label" <unsafe>` })).not.toContain('<unsafe>');
  });
});
