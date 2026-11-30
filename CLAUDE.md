# sh-links

Saint Helen's link-in-bio page (replaces linktr.ee/sainthelen). Live at links.sainthelen.org, Vercel project `sh-links` on the Adventii Media team.

## Content lives in one file
`data/links.json`. Nothing else should need to change for a normal update.

- `featured[]`: the "Coming up" list. `{ id, title, url, note?, start?, end? }`. Keep it basic: the event name as the title, and the note is one full, natural sentence with the facts (day, date, time, place, deadline), the way a friendly person on staff would say it. No kicker lines, taglines, choppy fragments ("In the church.") or copywriting. Do not use the `label` field (Matthew, Nov 25, 2026).
- `posts[]`: photo grid that mirrors Instagram. The page shows the **3 newest live posts** that qualify (below). `{ id, title, url, image, alt?, start, end?, bufferId? }`.
  - Only Instagram posts whose caption sends people to a link (a URL in the caption, or "link in bio" for a specific thing) go in, and the tile links to exactly that thing. A post with no link of its own (a feast day, a thank-you, a homily clip that only invites people to Mass) stays out. If the link is the parish website in general, leave it out too.
  - `start` = the moment the post goes out (Buffer `dueAt`, Eastern offset). Add scheduled posts ahead of time; the tile appears on its own when the post goes live. `end` = when the link stops being useful (event start, registration deadline, end of season).
  - Image: 480x600 JPG in `public/posts/YYYY-MM-DD-slug.jpg`. For photo posts, use the first image (Buffer asset `source`). For video posts, use the Buffer `thumbnail` URL (that is the cover Instagram shows), center-cropped to 4:5.
- `parish`: Mass times, confession, address, phone, office hours and map links. Confirmed against sainthelen.org/sacraments on Nov 29, 2026. Holy day and Christmas schedules go in `featured[]` as dated items, not here.
- `sections[]`: evergreen groups of links.

## Dates do the cleanup
`start` and `end` are ISO times with the Eastern offset (`-05:00` in winter, `-04:00` in summer). Anything outside its window is hidden at render time, and the page re-renders every five minutes (`revalidate = 300`), so dated items fall off on their own without a deploy. Every dated item needs an `end`: the event start for events, the deadline for registrations.

## Rules
- Only link to pages that are live. curl every new URL first and use the final URL after redirects.
- Copy follows the Saint Helen voice: plain, warm, logistics first, in full flowing sentences. No short choppy sentences or fragments, no wry closers, no em dashes, no "it's not X, it's Y". "Saint Helen", never "St. Helen's". No em dashes.
- Links to sainthelen.org get UTM tags automatically in `lib/links.ts`; do not add them by hand.
- Design is set (navy #1F346D, rust #CD5334, cream #FAF9F7, Libre Baskerville + Libre Franklin). Do not restyle without Matthew asking. Check any visual change in a browser at 390px wide.

## Deploying
Push to `main`. If the Vercel project is not yet linked to this repo, deploy through the Vercel connector (`create_deployment` with gitSource github matthewboylenow/sh-links, ref main, target production).
