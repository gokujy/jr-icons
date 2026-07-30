# @jr-icons/react

React adapter for the original, framework-independent definitions in `@jr-icons/core`.

```bash
pnpm add @jr-icons/core @jr-icons/react
```

Direct imports are recommended:

```tsx
import { userIcon } from '@jr-icons/core/icons/user';
import { JrIcon } from '@jr-icons/react';

export function AccountIcon() {
  return <JrIcon icon={userIcon} label="Account" size={24} />;
}
```

Dynamic names are optional:

```tsx
import { settingsIcon, userIcon } from '@jr-icons/core';
import { JrIcon, JrIconProvider, JrIconRegistry, useJrIcons } from '@jr-icons/react';

const registry = new JrIconRegistry().register([userIcon, settingsIcon]);

export function App() {
  return (
    <JrIconProvider registry={registry}>
      <JrIcon name="settings" decorative />
    </JrIconProvider>
  );
}
```

Missing names render nothing by default and never throw. Pass `fallback` to `JrIconRegistry` to
render a configured fallback. Icons inherit `currentColor`, are keyboard-neutral, support
accessible labels and titles, and include spin/pulse animations that respect reduced-motion
preferences.

`useJrIcons()` returns the nearest optional registry for components that need direct registry
access. See the [JR Icons repository](https://github.com/gokujy/jr-icons) for complete
documentation.
