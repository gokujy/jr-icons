import { DEFAULT_ICON_VIEW_BOX } from './constants.js';
import type { IconDefinition, IconValidationResult } from './types.js';

const namePattern = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
const supportedTypes = new Set(['path', 'circle', 'line', 'polyline', 'rect']);

/** Validates an icon definition without reading the DOM or throwing. */
export function validateIconDefinition(icon: IconDefinition): IconValidationResult {
  const errors: string[] = [];
  if (!namePattern.test(icon.name)) errors.push('name must use kebab-case');
  if (!icon.displayName.trim()) errors.push('displayName is required');
  if (icon.viewBox !== DEFAULT_ICON_VIEW_BOX)
    errors.push(`viewBox must be ${DEFAULT_ICON_VIEW_BOX}`);
  if (!icon.category) errors.push('category is required');
  if (!Array.isArray(icon.tags)) errors.push('tags must be an array');
  if (!Array.isArray(icon.nodes) || icon.nodes.length === 0)
    errors.push('at least one node is required');
  for (const node of icon.nodes) {
    if (!supportedTypes.has(node.type)) errors.push(`unsupported node type: ${String(node.type)}`);
    if (Object.keys(node.attributes).some((key) => /^on/i.test(key) || key === 'style')) {
      errors.push(`${node.type} contains an unsafe attribute`);
    }
  }
  return { valid: errors.length === 0, errors };
}
