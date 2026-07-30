<div align="center">

# ◇ JR Icons

**Logo placeholder · original SVG icons for every framework**

[Documentation](./apps/docs) · [Contributing](./CONTRIBUTING.md) · [Icon guidelines](./assets/icons/README.md) · [GitHub](https://github.com/gokujy/jr-icons)

</div>

> [!IMPORTANT]
> JR Icons is in early development. The architecture and tests are production-minded, but the
> library is not yet production-ready and its API may change before 1.0.

JR Icons is an independently developed SVG icon library. Its immutable TypeScript core has no
framework or DOM dependency, so the same definitions work in browsers, servers, Angular, React,
plain TypeScript, and future adapters. Every SVG in this repository is original project artwork.

The current catalogue contains 117 icons. It covers the icon names used by JRNG UI’s library and
documentation—including application, editor, file, status, navigation, dashboard, and media
concepts—while remaining independently implemented and independently consumable.

## Installation

```bash
pnpm add @jr-icons/core
```

For Angular:

```bash
pnpm add @jr-icons/core @jr-icons/angular
```

For React:

```bash
pnpm add @jr-icons/core @jr-icons/react
```

Install only the framework adapter your application needs. Angular users do not need the React
package, React users do not need the Angular package, and framework-independent applications can
use `@jr-icons/core` by itself.

## Core usage

Use the barrel for convenience:

```ts
import {
  iconToSvg,
  settingsIcon,
  userIcon,
  type IconDefinition,
  type IconName,
} from '@jr-icons/core';

const markup = iconToSvg(userIcon, { label: 'Account', size: 24 });
```

Or use an individual, tree-shakable export:

```ts
import { userIcon } from '@jr-icons/core/icons/user';
```

The core package produces ESM, declarations, source maps, and side-effect-free export maps. It
does not use Angular, React, browser DOM APIs, or unsafe HTML.

## Angular usage

Direct icon definitions are recommended because they make bundle contents explicit:

```ts
import { Component } from '@angular/core';
import { JrIconComponent } from '@jr-icons/angular';
import { userIcon } from '@jr-icons/core/icons/user';

@Component({
  standalone: true,
  imports: [JrIconComponent],
  template: `<jr-icon [icon]="userIcon" label="Account" />`,
})
export class AccountComponent {
  protected readonly userIcon = userIcon;
}
```

Dynamic names are opt-in:

```ts
import { JrIconRegistry } from '@jr-icons/angular';
import { settingsIcon, userIcon } from '@jr-icons/core';

iconRegistry.register([userIcon, settingsIcon]);
```

```html
<jr-icon name="settings" [size]="24" [strokeWidth]="2" />
```

Missing dynamic icons do not crash the application. Applications may provide `JR_ICON_CONFIG`
with a fallback definition and can disable development warnings.

## React usage

Direct definitions keep icon dependencies explicit and tree-shakable:

```tsx
import { userIcon } from '@jr-icons/core/icons/user';
import { JrIcon } from '@jr-icons/react';

export function AccountIcon() {
  return <JrIcon icon={userIcon} label="Account" size={24} />;
}
```

For dynamic names, register only the definitions the application needs:

```tsx
import { settingsIcon, userIcon } from '@jr-icons/core';
import { JrIcon, JrIconProvider, JrIconRegistry, useJrIcons } from '@jr-icons/react';

const registry = new JrIconRegistry().register([userIcon, settingsIcon]);

export function Toolbar() {
  return (
    <JrIconProvider registry={registry}>
      <JrIcon name="settings" title="Settings" />
    </JrIconProvider>
  );
}
```

Missing names render nothing without throwing. A registry can be configured with a fallback
definition and optional missing-name warnings.

Call `useJrIcons()` inside a provider when a component needs direct access to the optional
registry.

## Accessibility

Meaningful icons need a label (or a title):

```html
<jr-icon [icon]="checkIcon" label="Completed" />
```

Unlabelled icons are decorative by default. You can also be explicit:

```html
<jr-icon [icon]="chevronIcon" decorative />
```

Icons are keyboard-neutral, inherit `currentColor`, support CSS-string or numeric sizing, and
their scoped spin/pulse animations respect `prefers-reduced-motion`.

## Repository structure

```text
apps/docs/          Angular documentation and icon browser
packages/core/      Framework-independent definitions and utilities
packages/angular/   Standalone Angular component and optional registry
packages/react/     Tree-shakable React component and optional registry
assets/icons/       Original raw SVG sources and contribution rules
scripts/            Deterministic validation and TypeScript generation
.changeset/         Versioning and release notes
.github/            CI and contributor templates
```

Additional framework adapters can be added without changing the core architecture.

## Development

```bash
corepack enable
pnpm install
pnpm icons:generate
pnpm icons:check
pnpm dev
```

Useful commands:

| Command                            | Purpose                                                    |
| ---------------------------------- | ---------------------------------------------------------- |
| `pnpm validate`                    | Validate icons, formatting, lint, types, tests, and builds |
| `pnpm icons:check`                 | Validate sources, uniqueness, naming, and generated output |
| `pnpm --filter @jr-icons/docs dev` | Start the documentation app                                |
| `pnpm changeset`                   | Describe a user-facing package change                      |
| `pnpm format`                      | Format the repository                                      |

## Contributing

Read [CONTRIBUTING.md](./CONTRIBUTING.md) and the
[SVG contribution guide](./assets/icons/README.md). Icon pull requests must confirm originality:
copied, traced, or path-derived artwork from any other icon library is not accepted.

## JRNG UI relationship

JR Icons is independent from JRNG UI and does not depend on it. JRNG UI can later implement a
`<j-icon>` wrapper that internally uses `@jr-icons/angular`; this repository exposes only
`<jr-icon>`.

## Releases

Changesets handles version planning. Automated npm publication is intentionally not enabled yet.
A future manually approved workflow should use npm trusted publishing or a short-lived token,
publish with `--provenance`, and publish only after CI succeeds.

## License

[MIT](./LICENSE) © 2026 Jaydeepsinh Rathod.
