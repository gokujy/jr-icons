# Future release workflow

Automatic npm publishing is intentionally disabled during early development.

Before enabling it:

1. Protect the release environment and require maintainer approval.
2. Configure npm trusted publishing for the GitHub repository.
3. Run the complete CI workflow with a frozen lockfile.
4. Run `pnpm version-packages`, review the generated versions and changelogs, and merge them.
5. Build from the tagged commit and run `pnpm changeset publish --provenance`.
6. Grant the workflow only `contents: write` and `id-token: write` permissions needed for the
   release job.

Changesets' official action can later prepare release pull requests, but npm publication should
remain attached to an approved release environment.
