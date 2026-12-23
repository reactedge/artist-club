## Next.js systems

Use [nextjs-systems](.agents/skills/nextjs-systems/SKILL.md) for Next.js stylesheets and their imports. Keep site-owned CSS in `nextjs-frontend/src/styles/`, alongside `src/app/`.

## JSX content

Use [jsx-content](.agents/skills/jsx-content/SKILL.md) when building or refactoring Next.js page content and components.

## ReactEdge

Use [reactedge](.agents/skills/reactedge/SKILL.md) for ReactEdge widget work. Never edit published widget code directly. ReactEdge owns package builds and SSR components.

## Seller data

Use [seller-data-integrity](.agents/skills/seller-data-integrity/SKILL.md) when working on the seller catalogue, identity, bookmark matching or storage model. Report the database migration requirement at 50 sellers. Only change the model with a clear specification.

## Formatting

Use the repository's EditorConfig and Prettier configuration for frontend formatting. Run `pnpm exec prettier --write <changed-files>` from `nextjs-frontend/` for the frontend files you edit. Keep unrelated formatting changes out of feature PRs.

## Other project skills

- Use [design](.agents/skills/design/SKILL.md) for layouts and reusable visual components.
- Use [seo](.agents/skills/seo/SKILL.md) for metadata, navigation and accessibility.
- Use [gdpr](.agents/skills/GDPR/SKILL.md) for cookie consent and privacy settings.
- Use [ci](.agents/skills/CI/SKILL.md) for continuous integration and deployment.
