# Freedom Auto — Facebook Video Player CMS (Production)

Responsive Facebook video player with hamburger drawer + secure CMS. **No GitHub token in frontend** — publishing goes through Vercel serverless API.

## Features
- Mobile-responsive 16:9 Facebook player, hamburger side panel (overlay + ESC close)
- CMS login (`/admin.html`) via Password **or MPIN**, add/edit/reorder/delete multiple videos (playlist, max 50)
- Publish to GitHub `content.json` via API, localStorage backup/fallback
- Security headers, env-based secrets

## Deploy (Vercel)
1. Push this folder to GitHub repo `Smile-Wifi/freedom-auto` (keep `content.json` at root).
2. Import repo in Vercel.
3. Add Environment Variables (see `.env.example`): `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `GITHUB_TOKEN` (fine-grained PAT, Contents: Read/Write on this repo only), `GITHUB_OWNER`, `GITHUB_REPO`, `GITHUB_BRANCH`.
4. Deploy. Open `/admin.html`, login, paste Facebook video URL, Save.

## Local
`npx vercel dev` (needs `.env.local` copied from `.env.example`)

## Structure
`public/` static site · `api/login.js` auth · `api/content.js` GitHub read/write · `content.json` published content

Env: `ADMIN_PASSWORD`, `ADMIN_MPIN` (4-6 digits), `ADMIN_SESSION_SECRET`, `GITHUB_TOKEN`, `GITHUB_OWNER=Smile-Wifi`, `GITHUB_REPO=freedom-auto`
