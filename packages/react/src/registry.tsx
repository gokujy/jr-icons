import type { IconDefinition } from '@jr-icons/core';
import { createContext, type ReactNode, useContext } from 'react';

/** Configuration for dynamic icon-name lookup. */
export interface JrIconRegistryOptions {
  /** Definition rendered when a requested name is unavailable. */
  readonly fallback?: IconDefinition;
  /** Emits one console warning per missing name. Disabled by default. */
  readonly warnOnMissing?: boolean;
}

/** Optional runtime registry for applications that render icons by dynamic name. */
export class JrIconRegistry {
  readonly #icons = new Map<string, IconDefinition>();
  readonly #warnedNames = new Set<string>();
  readonly #options: JrIconRegistryOptions;

  constructor(options: JrIconRegistryOptions = {}) {
    this.#options = options;
  }

  /** Registers definitions for subsequent dynamic lookup. */
  register(icons: readonly IconDefinition[]): this {
    for (const icon of icons) this.#icons.set(icon.name, icon);
    return this;
  }

  /** Removes a dynamically registered icon. */
  unregister(name: string): boolean {
    return this.#icons.delete(name);
  }

  /** Returns a registered icon or the configured non-throwing fallback. */
  get(name: string): IconDefinition | undefined {
    const icon = this.#icons.get(name);
    if (icon) return icon;

    if (this.#options.warnOnMissing === true && !this.#warnedNames.has(name)) {
      this.#warnedNames.add(name);
      console.warn(`[JR Icons] Icon "${name}" is not registered.`);
    }

    return this.#options.fallback;
  }

  /** Checks whether an icon is explicitly registered. */
  has(name: string): boolean {
    return this.#icons.has(name);
  }
}

const JrIconRegistryContext = createContext<JrIconRegistry | undefined>(undefined);

export interface JrIconProviderProps {
  readonly registry: JrIconRegistry;
  readonly children: ReactNode;
}

/** Makes an optional icon registry available to descendant {@link JrIcon} components. */
export function JrIconProvider({ registry, children }: JrIconProviderProps) {
  return (
    <JrIconRegistryContext.Provider value={registry}>{children}</JrIconRegistryContext.Provider>
  );
}

/** Returns the closest optional JR Icons registry. */
export function useJrIcons(): JrIconRegistry | undefined {
  return useContext(JrIconRegistryContext);
}

/** @deprecated Use {@link useJrIcons}. */
export const useJrIconRegistry = useJrIcons;
