# ReactEdge in Art Club

The Next.js frontend defaults to the `trader` store in `next.config.ts`.
The directory uses the `sellerfinder` and `sellerlisting` widgets from
`reactedge/trader`. The layout supplies browser integrations through
`ReactEdgeProvider`.

## Run locally

From the repository root, run

```sh
cd nextjs-frontend
export SITE_URL=http://localhost:3000
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

Open `/` and check that the map and listings load. Save an artist and
reload the page to verify that the bookmark persists.

## Publish a release

The Publish Art Club workflow runs on a `v*` tag or a manual dispatch.
It deploys the contact API and syncs ReactEdge in parallel. Both jobs must
succeed before the frontend builds on the server.

The deployment root is `/var/www/art-club`. Provision the root and server
environment files before the first release. PM2 runs `art-club-contact-api`
from `contact-api` and `art-club-frontend` from `nextjs-frontend` on port 3005.
Keep the ReactEdge store name as `trader` to match the frontend imports.

The sync job reads `reactedge/trader/manifests` and transfers the registry,
shared runtime, manifests, SSR output and corresponding widget releases,
contracts and assets under `/var/www/art-club/reactedge/trader`. Each referenced
widget needs a `release/source/<widget>/index.js` module. The browser IIFE
alone cannot supply the adapter's named `Widget` export. Commit the matching
module and styles with each new manifest. Rebuild the frontend to refresh
`.reactedge/loaders.js`.
