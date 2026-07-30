import { InjectionToken } from '@angular/core';
import type { IconDefinition } from '@jr-icons/core';

/** Configuration for dynamic name lookup and missing icons. */
export interface JrIconConfig {
  readonly fallback?: IconDefinition;
  readonly warnOnMissing?: boolean;
}

/** Optional application-level JR Icons configuration. */
export const JR_ICON_CONFIG = new InjectionToken<JrIconConfig>('JR_ICON_CONFIG', {
  providedIn: 'root',
  factory: () => ({ warnOnMissing: true }),
});
