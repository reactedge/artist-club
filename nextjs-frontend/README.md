This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Formatting

Open `nextjs-frontend/` as your VS Code workspace and install the recommended
extensions for EditorConfig and Prettier to format supported frontend files on save. Other editors can use the same `.editorconfig`
and `.prettierrc.json` configuration. Prettier is pinned in the project dependencies.

From `nextjs-frontend/`:

```bash
pnpm exec prettier --write src/app/page.tsx # Format a changed file
pnpm exec prettier --check src/app/page.tsx # Check a changed file
pnpm format                               # Format the entire frontend
pnpm format:check                         # Check the entire frontend
```

Keep formatting limited to the files being edited in feature PRs. The whole-frontend
check is available for a separate formatting baseline; it is not yet a deployment gate.
ESLint remains responsible for code-quality checks.

## Contact form submissions

The ReactEdge ContactUs widget posts contact, report and claim forms directly
from the browser to the shared Python service. Before running Next.js or
building the site, set `NEXT_PUBLIC_CONTACT_MESSAGE_SERVICE_URL` to the full
submission URL shown in `.env.example` or to a local mock URL. The build
requires an absolute HTTP or HTTPS URL. Set `NEXT_PUBLIC_CLOUDFLARE_KEY` to
the public Turnstile site key.

The service must allow the site origin for JSON POST and OPTIONS, verify
Turnstile and route messages for the site hostname. Keep secrets there.
Treat `artistId`, `artistName` and claim authorisation as user input and
verify the listing before acting on a request.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## ReactEdge widgets

SellerFinder 2.0.1 loads artists directly in the browser. Set
`NEXT_PUBLIC_SELLERFINDER_URL=http://127.0.0.1:8100/members?directory=artmosaic`
for local development. Use a public HTTPS endpoint that allows requests from
the site in production. The map uses the URL set at build time.

Edit site data in `src/app/reactedge/contracts/`. Keep FAQ filenames aligned
with the Help menu IDs. The homepage listing and GET `/api/members` read the
same setting at server runtime, defaulting to the local URL above. No client
parameters are forwarded. Validated snapshots last one hour per process,
plus up to five minutes of service caching. A failed refresh allows retry.

Set `NEXT_PUBLIC_GOOGLE_API_KEY` for the interactive map and
`NEXT_PUBLIC_CLOUDFLARE_KEY` for contact verification before building.
Without a map key or directory URL the finder links to the artist listing.

Run `pnpm run build` followed by `pnpm run test:widgets` to check the
generated HTML against a local test service. Append `?reactedge_mount=0` to inspect the package previews.
