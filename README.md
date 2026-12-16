# Trio — team portfolio

One page for three people: Satyam Shukla (Laravel and full-stack), Ritik Kumar Pandey (mobile apps)
and Ritesh Pandey (marketing). Same visual language as `../reel-portfolio`, see its `DESIGN.md`.

The page is black and white. Colour belongs to people: each person has one `tone`, and it appears
when they are in focus. Portraits turn to colour from wherever the cursor enters. On phones, whoever
is in the middle of the screen is in colour.

## Run

```
npm install
npm run dev       # http://localhost:5175
npm run build     # type-checks, then writes dist/
npm run preview   # http://localhost:4175
```

## Edit

All content is in `src/data.ts`.

| To change | Edit |
| --- | --- |
| Team name and tagline | `team` (and the `<title>` and description in `index.html`) |
| A person's bio, skills, colour | `members` (`tone`; `lift` evens out the brightness of the grey photo) |
| Phone, LinkedIn, résumé | optional `phone`, `linkedin`, `resume` on a member; they show when set |
| Projects and campaigns | `projects`; add `links: [{ label, href }]` for a button |
| Jobs | `jobs` |
| "What do you need?" choices | `needs` |
| Ads section (steps, timeline, intro) | `ads` |
| Process steps | `relay` |

Photos are `public/people/<id>.webp` (1000×860, transparent, head about 500px tall and centred) and
`<id>-face.webp` (200×200).

## Contact form

Without a key, the form opens the visitor's email app with the message filled in, addressed to the
people they picked. To send from the page, copy `.env.example` to `.env` and add a Web3Forms key.
The key belongs to one inbox; the message says who it is for.
