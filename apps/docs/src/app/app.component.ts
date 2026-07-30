import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { JrIconComponent, JrIconRegistry } from '@jr-icons/angular';
import {
  type IconCategory,
  type IconDefinition,
  iconDefinitions,
  searchIcons,
} from '@jr-icons/core';

@Component({
  selector: 'jr-docs',
  standalone: true,
  imports: [JrIconComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  readonly #registry = inject(JrIconRegistry);
  readonly iconDefinitions = iconDefinitions;
  readonly query = signal('');
  readonly category = signal<IconCategory | 'all'>('all');
  readonly copied = signal('');
  readonly categories = [...new Set(iconDefinitions.map((icon) => icon.category))].sort();
  readonly filteredIcons = computed(() => {
    const category = this.category();
    return searchIcons(
      category === 'all' ? { query: this.query() } : { query: this.query(), category },
    );
  });

  constructor() {
    this.#registry.register(iconDefinitions);
  }

  setCategory(value: string): void {
    this.category.set(value as IconCategory | 'all');
  }

  async copy(value: string, key: string): Promise<void> {
    await navigator.clipboard.writeText(value);
    this.copied.set(key);
    globalThis.setTimeout(() => {
      if (this.copied() === key) this.copied.set('');
    }, 1400);
  }

  angularExample(icon: IconDefinition): string {
    return `<jr-icon name="${icon.name}" label="${icon.displayName}"></jr-icon>`;
  }

  reactExample(icon: IconDefinition): string {
    const variable = icon.name.replace(/-([a-z0-9])/g, (_, letter: string) => letter.toUpperCase());
    return `<JrIcon icon={${variable}Icon} label="${icon.displayName}" />`;
  }

  importExample(icon: IconDefinition): string {
    const variable = icon.name.replace(/-([a-z0-9])/g, (_, letter: string) => letter.toUpperCase());
    return `import { ${variable}Icon } from '@jr-icons/core/icons/${icon.name}';`;
  }
}
