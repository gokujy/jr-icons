import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const iconsDirectory = path.join(repositoryRoot, 'assets', 'icons');
export const iconNamePattern = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
export const supportedNodes = new Set(['path', 'circle', 'line', 'polyline', 'rect']);

const forbiddenPattern =
  /<(?:script|style|metadata|foreignObject|use|image)\b|(?:style|transform|on[a-z]+|href|xlink:href)\s*=/i;

export function toCamelCase(name) {
  return name.replace(/-([a-z0-9])/g, (_, letter) => letter.toUpperCase());
}

export function toDisplayName(name) {
  return name
    .split('-')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ');
}

export function parseAttributes(source) {
  const attributes = {};
  const pattern = /([:\w-]+)="([^"]*)"/g;
  for (const match of source.matchAll(pattern)) attributes[match[1]] = match[2];
  return attributes;
}

export function parseSvg(source) {
  const rootMatch = source.match(/^<svg\s+([^>]+)>([\s\S]*)<\/svg>\s*$/);
  if (!rootMatch) throw new Error('SVG must contain one root <svg> element');
  const nodes = [];
  const body = rootMatch[2];
  const elementPattern = /<([a-z]+)\s+([^>]*?)\/>/g;
  for (const match of body.matchAll(elementPattern)) {
    nodes.push({ type: match[1], attributes: parseAttributes(match[2]) });
  }
  return { attributes: parseAttributes(rootMatch[1]), body, nodes };
}

export function validateSvgSource(source, fileName = 'icon.svg') {
  const errors = [];
  let parsed;
  if (forbiddenPattern.test(source)) errors.push('contains a forbidden element or attribute');
  if (/<!--|<!DOCTYPE|<\?xml/i.test(source))
    errors.push('contains comments, metadata, or declarations');
  try {
    parsed = parseSvg(source);
  } catch (error) {
    return [error instanceof Error ? error.message : String(error)];
  }
  const root = parsed.attributes;
  const expected = {
    viewBox: '0 0 24 24',
    width: '24',
    height: '24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  };
  for (const [attribute, value] of Object.entries(expected)) {
    if (root[attribute] !== value) errors.push(`root ${attribute} must be "${value}"`);
  }
  if (root.xmlns !== 'http://www.w3.org/2000/svg') errors.push('root xmlns is missing or invalid');
  if (/<g\b/i.test(parsed.body)) errors.push('unnecessary groups are not allowed');
  if (parsed.nodes.length === 0) errors.push('contains no supported drawing nodes');
  for (const node of parsed.nodes) {
    if (!supportedNodes.has(node.type)) errors.push(`unsupported <${node.type}> element`);
    for (const [attribute, value] of Object.entries(node.attributes)) {
      if (attribute === 'fill' && !['none', 'currentColor'].includes(value)) {
        errors.push(`<${node.type}> uses fixed fill "${value}"`);
      }
      if (attribute === 'stroke' && value !== 'currentColor') {
        errors.push(`<${node.type}> uses fixed stroke "${value}"`);
      }
    }
  }
  const fileStem = path.basename(fileName, '.svg');
  if (!iconNamePattern.test(fileStem)) errors.push('file name must use kebab-case');
  return errors;
}

export async function loadIconSources(directory = iconsDirectory) {
  const entries = (await readdir(directory))
    .filter((name) => name.endsWith('.svg'))
    .sort((left, right) => left.localeCompare(right));
  return Promise.all(
    entries.map(async (fileName) => ({
      fileName,
      name: path.basename(fileName, '.svg'),
      source: await readFile(path.join(directory, fileName), 'utf8'),
    })),
  );
}

export function findDuplicateNames(icons) {
  const seen = new Set();
  return icons.map(({ name }) => name).filter((name) => (seen.has(name) ? true : !seen.add(name)));
}

export function findDuplicatePathData(icons) {
  const owners = new Map();
  const duplicates = [];
  for (const icon of icons) {
    for (const match of icon.source.matchAll(/\bd="([^"]+)"/g)) {
      const normalized = match[1].replace(/\s+/g, ' ').trim();
      const owner = owners.get(normalized);
      if (owner && owner !== icon.name)
        duplicates.push({ pathData: normalized, icons: [owner, icon.name] });
      else owners.set(normalized, icon.name);
    }
  }
  return duplicates;
}

export async function validateIconSet(directory = iconsDirectory) {
  const icons = await loadIconSources(directory);
  const errors = [];
  for (const icon of icons) {
    for (const error of validateSvgSource(icon.source, icon.fileName)) {
      errors.push(`${icon.fileName}: ${error}`);
    }
  }
  for (const name of findDuplicateNames(icons)) errors.push(`duplicate icon name: ${name}`);
  for (const duplicate of findDuplicatePathData(icons)) {
    errors.push(`duplicate path data in ${duplicate.icons.join(' and ')}: ${duplicate.pathData}`);
  }
  return { icons, errors };
}
