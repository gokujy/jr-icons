import { iconDefinitions, iconNames, iconRegistry } from './generated/registry.js';
import type { IconDefinition, IconName, IconSearchOptions } from './index-internal.js';

/** Retrieves a built-in icon definition by its generated name. */
export function getIcon(name: string): IconDefinition | undefined {
  return iconRegistry.get(name as IconName);
}

/** Checks whether a built-in icon name exists. */
export function hasIcon(name: string): name is IconName {
  return iconRegistry.has(name as IconName);
}

/** Lists all built-in icon names in deterministic alphabetical order. */
export function listIconNames(): readonly IconName[] {
  return iconNames;
}

/** Searches built-in icons by name, display name, category, and tags. */
export function searchIcons(options: IconSearchOptions | string = {}): readonly IconDefinition[] {
  const normalized = typeof options === 'string' ? { query: options } : options;
  const query = normalized.query?.trim().toLocaleLowerCase();
  const requestedTags = normalized.tags?.map((tag) => tag.toLocaleLowerCase());
  return iconDefinitions.filter((icon) => {
    if (normalized.category && icon.category !== normalized.category) return false;
    if (requestedTags?.length && !requestedTags.every((tag) => icon.tags.includes(tag)))
      return false;
    if (!query) return true;
    return [icon.name, icon.displayName, icon.category, ...icon.tags].some((value) =>
      value.toLocaleLowerCase().includes(query),
    );
  });
}
