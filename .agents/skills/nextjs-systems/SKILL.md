---
name: nextjs-systems
description: Organize Artist Club Next.js stylesheets and their imports. Use when adding, moving or editing CSS, CSS Modules, styled components, route styles or stylesheet configuration in nextjs-frontend.
---

# Next.js stylesheet placement

Keep site-owned CSS in `nextjs-frontend/src/styles/`, a sibling of `src/app/`. This includes CSS Modules and component styles. Keep route files in `src/app/` and React components in their existing feature folders.

- Import `@/styles/globals.css` from `src/app/layout.tsx`. Keep the Tailwind CSS path in `components.json` set to `src/styles/globals.css`.
- Import page styles from the route that needs them, for example `import "@/styles/artist-home.css";`. Group related files under `src/styles/directory/` or `src/styles/components/` as appropriate.
- Preserve stylesheet order and relative CSS imports. The directory entry point is `@/styles/directory/directory.css`.
- SellerFinder reads `src/styles/directory/seller-finder-theme.css` as text on the server for its shadow root. Keep filesystem reads relative to the frontend working directory. Leave ReactEdge release files and published assets in their managed locations.

When moving CSS, check imports, configuration, filesystem reads and relative asset URLs. Verify the affected routes in a browser since type checking alone can miss broken stylesheet paths.
