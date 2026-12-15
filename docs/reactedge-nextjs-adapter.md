# ReactEdge in Art Club

The Next.js frontend uses the `artist-club` store in `next.config.ts`.
The directory uses the `sellerfinder` and `sellerlisting` widgets from
`reactedge/artist-club`. The layout supplies browser integrations through
`ReactEdgeProvider`.

In ReactEdge, set `PHP_ENV=0` for the `artist-club` target and its orchestrator.
The homepage uses `artistfinder` and `artistlisting` as instances of `sellerfinder`
and `sellerlisting`. Keep both instances in the registry with their `artists.json`
contracts when rebuilding the workspace.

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

The sync job reads `reactedge/artist-club/manifests` and transfers the registry,
shared runtime, manifests, SSR output and corresponding widget releases,
contracts and assets under `/var/www/art-club/reactedge/artist-club`. Each referenced
widget needs a `release/source/<widget>/index.js` module. The browser IIFE
alone cannot supply the adapter's named `Widget` export. Commit the matching
module and styles with each new manifest. Rebuild the frontend to refresh
`.reactedge/loaders.js`.
