# Release tags

From the repository root, set up each clone once with `git config --local core.hooksPath .githooks`.
Install the frontend dependencies with `pnpm --dir nextjs-frontend install --frozen-lockfile`.

Commit the changes you want to release. Replace the example version with the next release version.

```sh
scripts/tag v1.2.3
git push origin refs/tags/v1.2.3
```

The script generates Next.js route types and runs TypeScript on a temporary copy of HEAD before creating the tag. Local edits are excluded. The pre-push hook checks the commit behind each outgoing tag, including annotated tags. Both checks use the dependencies installed in this checkout.

Plain `git tag` skips the creation check. A clone without the hook or a push with `--no-verify` can bypass the push check. GitHub Actions checks the frozen dependencies and TypeScript before deploying a `v*` tag or a manual release. This happens after GitHub accepts the tag. Repository-wide enforcement requires restricting tag creation on GitHub to a trusted release process.
