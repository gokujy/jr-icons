import { TestBed } from '@angular/core/testing';
import { checkIcon, settingsIcon, userIcon } from '@jr-icons/core';

import { JrIconComponent } from './icon.component.js';
import { JrIconRegistry } from './icon-registry.js';

describe('JrIconComponent', () => {
  async function render(inputs: Record<string, unknown>) {
    await TestBed.configureTestingModule({ imports: [JrIconComponent] }).compileComponents();
    const fixture = TestBed.createComponent(JrIconComponent);
    for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
    fixture.detectChanges();
    return fixture;
  }

  afterEach(() => TestBed.resetTestingModule());

  it('renders a direct icon definition', async () => {
    const fixture = await render({ icon: userIcon });
    expect(fixture.nativeElement.querySelectorAll('circle')).toHaveLength(1);
    const pathNode = userIcon.nodes.find((node) => node.type === 'path');
    expect(fixture.nativeElement.querySelector('path')?.getAttribute('d')).toBe(
      pathNode?.attributes.d,
    );
  });

  it('renders an icon by registered name', async () => {
    await TestBed.configureTestingModule({ imports: [JrIconComponent] }).compileComponents();
    TestBed.inject(JrIconRegistry).register([settingsIcon]);
    const fixture = TestBed.createComponent(JrIconComponent);
    fixture.componentRef.setInput('name', 'settings');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('svg')).not.toBeNull();
    expect(fixture.nativeElement.querySelectorAll('circle')).toHaveLength(1);
  });

  it('applies size, dimensions, color, and stroke width', async () => {
    const fixture = await render({
      icon: userIcon,
      size: '2rem',
      width: 40,
      color: 'tomato',
      strokeWidth: 1.25,
    });
    const svg = fixture.nativeElement.querySelector('svg');
    expect(svg.getAttribute('width')).toBe('40');
    expect(svg.getAttribute('height')).toBe('2rem');
    expect(svg.style.color).toBe('tomato');
    expect(svg.getAttribute('stroke-width')).toBe('1.25');
  });

  it('renders meaningful and decorative accessibility states', async () => {
    const meaningful = await render({ icon: checkIcon, label: 'Completed' });
    const meaningfulSvg = meaningful.nativeElement.querySelector('svg');
    expect(meaningfulSvg.getAttribute('aria-label')).toBe('Completed');
    expect(meaningfulSvg.getAttribute('role')).toBe('img');
    expect(meaningfulSvg.hasAttribute('aria-hidden')).toBe(false);
    TestBed.resetTestingModule();
    const decorative = await render({ icon: checkIcon, decorative: true, label: 'Ignored' });
    expect(decorative.nativeElement.querySelector('svg').getAttribute('aria-hidden')).toBe('true');
  });

  it('supports title, spin, and pulse', async () => {
    const fixture = await render({ icon: checkIcon, title: 'Success', spin: true, pulse: true });
    const svg = fixture.nativeElement.querySelector('svg');
    expect(svg.querySelector('title')?.textContent).toBe('Success');
    expect(svg.classList.contains('jr-icon--spin')).toBe(true);
    expect(svg.classList.contains('jr-icon--pulse')).toBe(true);
  });

  it('handles an unregistered icon without throwing', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const fixture = await render({ name: 'not-registered' });
    expect(fixture.nativeElement.querySelector('svg')).toBeNull();
  });

  it('contains reduced-motion-compatible scoped CSS', () => {
    const styles = (JrIconComponent as unknown as { ɵcmp: { styles: string[] } }).ɵcmp.styles.join(
      '',
    );
    expect(styles).toContain('prefers-reduced-motion');
    expect(styles).toMatch(/animation:\s*none/);
  });
});
