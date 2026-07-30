import { checkIcon, settingsIcon, userIcon } from '@jr-icons/core';
import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { JR_ICON_ANIMATION_STYLES, JrIcon } from './icon.js';
import { JrIconProvider, JrIconRegistry, useJrIcons } from './registry.js';

describe('JrIcon', () => {
  it('renders a direct icon definition as safe SVG nodes', () => {
    const { container } = render(<JrIcon icon={userIcon} />);
    const svg = container.querySelector('svg');
    const pathNode = userIcon.nodes.find((node) => node.type === 'path');

    expect(svg).toBeInTheDocument();
    expect(svg?.querySelector('circle')).toBeInTheDocument();
    expect(svg?.querySelector('path')).toHaveAttribute('d', pathNode?.attributes.d);
    expect(container.querySelector('script')).not.toBeInTheDocument();
  });

  it('renders a registered dynamic name through the provider', () => {
    const registry = new JrIconRegistry().register([settingsIcon]);
    const { container } = render(
      <JrIconProvider registry={registry}>
        <JrIcon name="settings" />
      </JrIconProvider>,
    );

    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(registry.has('settings')).toBe(true);
  });

  it('exposes the provider registry through useJrIcons', () => {
    const registry = new JrIconRegistry().register([settingsIcon]);

    function RegistryConsumer() {
      return <span>{useJrIcons()?.has('settings') ? 'registered' : 'missing'}</span>;
    }

    render(
      <JrIconProvider registry={registry}>
        <RegistryConsumer />
      </JrIconProvider>,
    );

    expect(screen.getByText('registered')).toBeInTheDocument();
  });

  it('applies dimensions, color, stroke width, class name, and a forwarded ref', () => {
    const ref = createRef<SVGSVGElement>();
    render(
      <JrIcon
        ref={ref}
        icon={userIcon}
        size="2rem"
        width={40}
        color="tomato"
        strokeWidth={1.25}
        className="account-icon"
      />,
    );

    expect(ref.current).toHaveAttribute('width', '40');
    expect(ref.current).toHaveAttribute('height', '2rem');
    expect(ref.current).toHaveAttribute('color', 'tomato');
    expect(ref.current).toHaveAttribute('stroke-width', '1.25');
    expect(ref.current).toHaveClass('jr-icon', 'account-icon');
  });

  it('uses accessible defaults for meaningful and decorative icons', () => {
    const { rerender } = render(<JrIcon icon={checkIcon} label="Completed" />);
    const meaningful = screen.getByRole('img', { name: 'Completed' });

    expect(meaningful).not.toHaveAttribute('aria-hidden');
    expect(meaningful).toHaveAttribute('focusable', 'false');

    rerender(<JrIcon icon={checkIcon} decorative label="Ignored" />);
    const decorative = document.querySelector('svg');
    expect(decorative).toHaveAttribute('aria-hidden', 'true');
    expect(decorative).not.toHaveAttribute('role');
    expect(decorative).not.toHaveAttribute('aria-label');
  });

  it('renders a title and animation classes', () => {
    const { container } = render(<JrIcon icon={checkIcon} title="Success" spin pulse />);
    const svg = container.querySelector('svg');

    expect(svg?.querySelector('title')).toHaveTextContent('Success');
    expect(svg).toHaveAccessibleName('Success');
    expect(svg).toHaveClass('jr-icon--spin', 'jr-icon--pulse');
  });

  it('handles missing icons and configurable fallbacks without throwing', () => {
    const emptyRegistry = new JrIconRegistry();
    const first = render(<JrIcon name="missing" registry={emptyRegistry} />);
    expect(first.container.querySelector('svg')).not.toBeInTheDocument();

    const fallbackRegistry = new JrIconRegistry({ fallback: checkIcon });
    first.rerender(<JrIcon name="missing" registry={fallbackRegistry} />);
    expect(first.container.querySelector('svg')).toBeInTheDocument();
  });

  it('contains reduced-motion-compatible animation CSS', () => {
    expect(JR_ICON_ANIMATION_STYLES).toContain('prefers-reduced-motion');
    expect(JR_ICON_ANIMATION_STYLES).toMatch(/animation:none/);
  });

  it('renders during server-side rendering without browser globals', () => {
    const markup = renderToStaticMarkup(<JrIcon icon={userIcon} label="Account" />);

    expect(markup).toContain('<svg');
    expect(markup).toContain('aria-label="Account"');
    expect(markup).toContain('stroke="currentColor"');
  });
});
