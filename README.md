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

## How it goes live

GitHub builds the site and sends it to Cloudflare, which serves it from the Worker `whicheveronehashorns` in Andy's
Cloudflare account. The steps are in `.github/workflows/publish.yml`.

1. Make the change on a branch and open a pull request into `main`.
2. GitHub builds it and comments a preview link on the pull request. Anyone with the link can open it.
3. Merge when it should be public. **Merging is publishing**: the live site updates a minute or two later.

**If something fails**, open the repo's Actions tab, click the red run and read the step that failed. The live site stays
as it was until a run on `main` succeeds.

- Publishing uses two secrets, under Settings > Secrets and variables > Actions: `CLOUDFLARE_API_TOKEN`, which should only
  be able to edit this one Worker, and `CLOUDFLARE_ACCOUNT_ID`. Never put the token in a file, a chat or a commit.
- If the token stops working, make a new one in Cloudflare and replace the secret.
- Cloudflare's own builds (Workers & Pages > Settings > Builds) are not used. Do not connect them as well.
- Never run `wrangler login` or a real `wrangler deploy` from a personal computer.
- The `name` in `wrangler.jsonc` must stay `whicheveronehashorns`. Leave `routes` out of that file.
