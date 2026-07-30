import { inject, Injectable, isDevMode } from '@angular/core';
import type { IconDefinition } from '@jr-icons/core';

import { JR_ICON_CONFIG, type JrIconConfig } from './icon-config.js';

/** Optional runtime registry for applications that render icons by dynamic name. */
@Injectable({ providedIn: 'root' })
export class JrIconRegistry {
  readonly #icons = new Map<string, IconDefinition>();
  readonly #warnedNames = new Set<string>();
  readonly #config: JrIconConfig = inject(JR_ICON_CONFIG);

  /** Registers definitions for subsequent dynamic lookup. */
  register(icons: readonly IconDefinition[]): void {
    for (const icon of icons) this.#icons.set(icon.name, icon);
  }

  /** Removes a dynamically registered icon. */
  unregister(name: string): boolean {
    return this.#icons.delete(name);
  }

  /** Returns a registered icon or the configured non-throwing fallback. */
  get(name: string): IconDefinition | undefined {
    const icon = this.#icons.get(name);
    if (icon) return icon;
    if (isDevMode() && this.#config.warnOnMissing !== false && !this.#warnedNames.has(name)) {
      this.#warnedNames.add(name);
      console.warn(`[JR Icons] Icon "${name}" is not registered.`);
    }
    return this.#config.fallback;
  }

  /** Checks whether an icon is explicitly registered. */
  has(name: string): boolean {
    return this.#icons.has(name);
  }
}
