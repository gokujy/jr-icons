import { getAccessibleSvgAttributes } from './accessibility.js';
import {
  DEFAULT_ICON_FILL,
  DEFAULT_ICON_SIZE,
  DEFAULT_ICON_STROKE,
  DEFAULT_ICON_STROKE_LINECAP,
  DEFAULT_ICON_STROKE_LINEJOIN,
  DEFAULT_ICON_STROKE_WIDTH,
} from './constants.js';
import { escapeSvgValue } from './escape.js';
import type { IconDefinition, IconNode, SvgSerializationOptions } from './types.js';

const svgAttributeNames: Record<string, string> = {
  className: 'class',
  strokeLinecap: 'stroke-linecap',
  strokeLinejoin: 'stroke-linejoin',
  strokeWidth: 'stroke-width',
};

function attributesToString(attributes: Readonly<Record<string, unknown>>): string {
  return Object.entries(attributes)
    .filter((entry): entry is [string, string | number] => entry[1] !== undefined)
    .map(([name, value]) => `${svgAttributeNames[name] ?? name}="${escapeSvgValue(value)}"`)
    .join(' ');
}

function serializeNode(node: IconNode): string {
  return `<${node.type} ${attributesToString(node.attributes)}/>`;
}

/** Serializes a trusted icon definition to an SSR-safe SVG string. */
export function iconToSvg(icon: IconDefinition, options: SvgSerializationOptions = {}): string {
  const size = options.size ?? DEFAULT_ICON_SIZE;
  const width = options.width ?? size;
  const height = options.height ?? size;
  const accessible = getAccessibleSvgAttributes(options);
  const attributes = attributesToString({
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: icon.viewBox,
    width,
    height,
    fill: DEFAULT_ICON_FILL,
    stroke: options.color ?? DEFAULT_ICON_STROKE,
    strokeWidth: options.strokeWidth ?? DEFAULT_ICON_STROKE_WIDTH,
    strokeLinecap: DEFAULT_ICON_STROKE_LINECAP,
    strokeLinejoin: DEFAULT_ICON_STROKE_LINEJOIN,
    className: options.className,
    ...accessible,
  });
  const title = options.title ? `<title>${escapeSvgValue(options.title)}</title>` : '';
  return `<svg ${attributes}>${title}${icon.nodes.map(serializeNode).join('')}</svg>`;
}
