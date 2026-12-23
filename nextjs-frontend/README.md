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

The Contact us widget submits JSON to `POST /api/send/message`.
Set `CONTACT_MESSAGE_SERVICE_URL` in the Next.js server environment to the full
URL of the [Contact API submission endpoint](../contact-api/README.md), for example
`http://localhost:8001/send/message` when running both services locally. The
relay accepts JSON bodies up to 32 KiB and forwards them to the Contact API.
The API validates the form and Turnstile token before sending the email.
A successful upstream response returns HTTP 204 to the widget.

For a widget hosted on a different origin, set its `data.endpoint` to the
absolute Next.js endpoint URL and set `NEXT_PUBLIC_CONTACT_MESSAGE_ALLOWED_ORIGIN` in
Next.js to the exact page origin, such as `https://www.example.com`. This
enables the JSON POST and its OPTIONS preflight for that origin.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## ReactEdge widgets

SellerFinder 2.0.0 is a local ReactEdge package from widget-sellerfinder
commit `5c5e6a6` (feat/seller-directory-api). The version was bumped in staging
for the breaking preview and runtime contract change. Keep the tarball in
`vendor/` until this version is available from npm.
Edit site data in `src/app/reactedge/contracts/`. Keep FAQ filenames aligned
with the Help menu IDs. The finder, listing and bookmarks use the
Art Mosaic directory. Set `MEMBER_API_ORIGIN` on the Next.js server to the
shared service origin (default `http://127.0.0.1:8100`). The homepage and
same-origin GET `/api/members` read `/members?directory=artmosaic`. No client
parameters are forwarded. Validated snapshots last one hour per process,
plus up to five minutes of service caching. A failed refresh allows retry.

Set `NEXT_PUBLIC_GOOGLE_API_KEY` for the interactive map and
`NEXT_PUBLIC_CLOUDFLARE_KEY` for contact verification before building.
Without a map key the finder links to the artist listing.

Run `pnpm run build` followed by `pnpm run test:widgets` to check the
generated HTML against a local test service. Append `?reactedge_mount=0` to inspect the package previews.
