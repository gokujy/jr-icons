# Contributing to JR Icons

Thank you for helping build an original, portable icon system.

## Set up the repository

Requirements are Node.js 20.19 or newer and pnpm 10 or newer.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm icons:check
pnpm validate
```

Create a Changeset with `pnpm changeset` for user-facing package changes. Documentation-only and
test-only changes generally do not need one.

## Contribute an icon

1. Read `assets/icons/README.md`.
2. Create original artwork on the JR Icons 24×24 grid.
3. Save it as `assets/icons/<kebab-case-name>.svg`.
4. Add its category and search tags to `assets/icons/metadata.json`.
5. Run `pnpm icons:generate`, then `pnpm icons:check`.
6. Add or update behavioral tests where the contribution changes generation behavior.
7. Complete every item in `.github/ICON_CONTRIBUTION_CHECKLIST.md`.

Never copy, trace, translate, mechanically modify, or reuse SVG path data from Lucide, Material
Icons, PrimeIcons, Font Awesome, Heroicons, or any other icon source. Libraries may be considered
only as feature and naming references.

## Code standards

- Keep the core framework-independent and free from DOM APIs.
- Preserve strict TypeScript and immutable public types.
- Use type-only imports where applicable.
- Never render icon data with `innerHTML`.
- Add JSDoc to public APIs where intent is not already obvious.
- Keep generated files deterministic; edit raw SVG sources or the generator instead.
- Use direct behavioral assertions rather than snapshot-only tests.

## Pull requests

Keep a pull request focused, explain API or visual decisions, and include the checks you ran.
Maintainers may request optical adjustments even when an SVG passes mechanical validation.

By submitting code or artwork, you agree that your contribution may be distributed under the
repository's MIT license.
