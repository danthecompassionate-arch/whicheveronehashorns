# whicheveronehashorns.com

The public website for *Whichever One Has Horns*: the novel, the D&D videos, and the privacy and terms pages Google
needs for the Scone of Truth uploader. **Everything in this repo is public.** No campaign secrets, player names or drafts.

## Change something

| What | Where |
|---|---|
| Links, Ken's credit, contact email, policy date | `src/site.ts` |
| A page's words | `src/pages/` (one file per page) |
| Colours, fonts, spacing | `src/style.css` |
| Menu and footer | `src/layouts/Page.astro` |
| Pictures | `src/assets/` |

See it on your computer: `npm install` once, then `npm run dev` and open the address it prints.
Check it before publishing: `npm run build`, then `npx wrangler deploy --dry-run` (this publishes nothing).

## How it goes live (NOT CONNECTED YET)

The plan: GitHub `main` changes -> Cloudflare builds it -> the Worker `whicheveronehashorns` (Andy's Cloudflare account)
serves it. Settings live in the Cloudflare dashboard: Workers & Pages > whicheveronehashorns > Settings > Builds.

- Branch `main`; build `npm run build`; deploy `npx wrangler deploy`; preview `npx wrangler preview`; preview builds on.
- Never run `wrangler login` or a real `wrangler deploy` from a personal computer.
- The `name` in `wrangler.jsonc` must stay `whicheveronehashorns`. Leave `routes` out of that file.
- Once connected, change the site through a branch and a pull request. Merging is publishing.
