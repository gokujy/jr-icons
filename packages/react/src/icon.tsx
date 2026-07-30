import {
  DEFAULT_ICON_SIZE,
  DEFAULT_ICON_STROKE_WIDTH,
  getAccessibleSvgAttributes,
  type IconDefinition,
  type IconNode,
  type SvgLength,
} from '@jr-icons/core';
import { forwardRef, type ReactElement } from 'react';

import { type JrIconRegistry, useJrIcons } from './registry.js';

/** Props supported by the React JR icon adapter. */
export interface JrIconProps {
  /** Dynamic icon name. Requires a registry unless `icon` is also supplied. */
  readonly name?: string;
  /** Direct icon definition. Recommended for explicit, tree-shakable imports. */
  readonly icon?: IconDefinition;
  readonly size?: SvgLength;
  readonly width?: SvgLength;
  readonly height?: SvgLength;
  readonly strokeWidth?: SvgLength;
  readonly color?: string;
  readonly label?: string;
  readonly decorative?: boolean;
  readonly title?: string;
  readonly spin?: boolean;
  readonly pulse?: boolean;
  readonly className?: string;
  /** Overrides the nearest provider registry for this icon. */
  readonly registry?: JrIconRegistry;
}

/** Static, SVG-local animation rules with a reduced-motion override. */
export const JR_ICON_ANIMATION_STYLES = `
.jr-icon--spin{animation:jr-icon-spin 1.2s linear infinite}
.jr-icon--pulse{animation:jr-icon-pulse 1.4s ease-in-out infinite}
@keyframes jr-icon-spin{to{transform:rotate(360deg)}}
@keyframes jr-icon-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.55;transform:scale(.9)}}
@media (prefers-reduced-motion:reduce){.jr-icon--spin,.jr-icon--pulse{animation:none}}
`;

function nodeStrokeAttributes(node: IconNode) {
  return {
    fill: node.attributes.fill,
    stroke: node.attributes.stroke,
    strokeWidth: node.attributes.strokeWidth,
    strokeLinecap: node.attributes.strokeLinecap,
    strokeLinejoin: node.attributes.strokeLinejoin,
  };
}

function renderNode(node: IconNode, index: number): ReactElement {
  const common = { key: index, ...nodeStrokeAttributes(node) };

  switch (node.type) {
    case 'path':
      return <path {...common} d={node.attributes.d} />;
    case 'circle':
      return (
        <circle {...common} cx={node.attributes.cx} cy={node.attributes.cy} r={node.attributes.r} />
      );
    case 'line':
      return (
        <line
          {...common}
          x1={node.attributes.x1}
          y1={node.attributes.y1}
          x2={node.attributes.x2}
          y2={node.attributes.y2}
        />
      );
    case 'polyline':
      return <polyline {...common} points={node.attributes.points} />;
    case 'rect':
      return (
        <rect
          {...common}
          x={node.attributes.x}
          y={node.attributes.y}
          width={node.attributes.width}
          height={node.attributes.height}
          rx={node.attributes.rx}
          ry={node.attributes.ry}
        />
      );
  }
}

/**
 * Renders an original JR icon from a direct definition or an optional dynamic registry.
 *
 * The component emits SVG elements directly and never injects HTML.
 */
export const JrIcon = forwardRef<SVGSVGElement, JrIconProps>(function JrIcon(
  {
    name,
    icon,
    size = DEFAULT_ICON_SIZE,
    width,
    height,
    strokeWidth = DEFAULT_ICON_STROKE_WIDTH,
    color = 'currentColor',
    label,
    decorative,
    title,
    spin = false,
    pulse = false,
    className,
    registry,
  },
  ref,
) {
  const contextRegistry = useJrIcons();
  const definition = icon ?? (name ? (registry ?? contextRegistry)?.get(name) : undefined);

  if (!definition) return null;

  const accessibility = getAccessibleSvgAttributes({
    ...(label === undefined ? {} : { label }),
    ...(title === undefined ? {} : { title }),
    ...(decorative === undefined ? {} : { decorative }),
  });
  const classes = [
    'jr-icon',
    spin ? 'jr-icon--spin' : undefined,
    pulse ? 'jr-icon--pulse' : undefined,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={definition.viewBox}
      width={width ?? size}
      height={height ?? size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      color={color}
      className={classes}
      aria-hidden={accessibility['aria-hidden'] === 'true' ? true : undefined}
      aria-label={accessibility['aria-label']}
      role={accessibility.role}
      focusable="false"
    >
      <style>{JR_ICON_ANIMATION_STYLES}</style>
      {title ? <title>{title}</title> : null}
      {definition.nodes.map(renderNode)}
    </svg>
  );
});

JrIcon.displayName = 'JrIcon';
