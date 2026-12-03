# Deployment and release policy

## Branches
- `main`: production.
- `developer`: active development.
- `pruebas`: optional third branch for a release candidate.

Maximum: three long-lived branches. Develop in `developer`, validate, then promote a stable block to `main`.

## CI gate
GitHub Actions workflow `Validate portfolio` runs:
1. `npm ci`.
2. `npm audit` summary.
3. `npm run check` (lint, TypeScript, production build).
4. Smoke tests against the built application for the public pages and knowledge endpoints.

Do not promote to `main` unless the latest commit has a successful workflow.

## Vercel
- Project: `portfolio-fabricio-correa`.
- Production is deployed from `main`.
- Automatic Preview deployments are disabled to avoid repeated Vercel builds from every development push.
- Do not re-enable previews unless Diego explicitly asks or a single approved visual review requires it.
- A push to `main` triggers a production deployment. Promote only complete, validated blocks.
- Public portfolio domain selected for now: `https://portfolio-fabricio-correa.vercel.app` (Diego will add a custom domain later).
- Primary contact channel: WhatsApp Business at `+34 613 44 02 23` (`https://wa.me/34613440223`).
- Do not require visitors to provide an email address to contact Diego; primary CTAs must open the WhatsApp conversation.
- `NEXT_PUBLIC_SITE_URL` overrides the default canonical/sitemap URL.

## Public access and SSO
Vercel currently has SSO protection configured as `all_except_custom_domains`. The default Vercel domain has not been verified as anonymously accessible. The portfolio is intended to be public and used as a knowledge source by WhatsApp Business, so access protection must be resolved before claiming the site is publicly crawlable.

Do not disable SSO or add a custom domain without confirming the public-domain decision and ensuring the legacy admin is not exposed.

## Admin and Firebase
- Legacy Firebase admin panel is disabled unless `NEXT_PUBLIC_ADMIN_EMAIL` is configured.
- The admin layout redirects to home when that variable is absent.
- `ProtectedRoute` also requires the signed-in email to match the configured admin email.
- Legacy write APIs were removed.
- The Firebase Admin SDK was removed from dependencies because the portfolio no longer uses it.
- Old `FIREBASE_ADMIN_*` environment variables may remain in Vercel; do not delete them without confirming there are no external uses.
- Active Firestore rules have not been verified. `FIRESTORE_RULES.md` is a proposal only. Before enabling the admin, verify the real UID and deploy/test rules that restrict writes to that UID.
- If admin is not required, prefer managing portfolio content through reviewed Git commits instead of reintroducing a CMS.

## Environment variables
See `.env.example`.
- `NEXT_PUBLIC_SITE_URL`: canonical public URL.
- `NEXT_PUBLIC_ADMIN_EMAIL`: leave empty to keep admin disabled.
- `NEXT_PUBLIC_FIREBASE_*`: only needed if the legacy admin is deliberately re-enabled after Firestore security verification.
- Never commit secrets or Firebase private keys.

## Images
All final AI-generated imagery is reserved for the last phase. Follow `docs/ASSET_PLAN.md`. Do not generate or add final images while content, layout or responsive structure is still changing.
