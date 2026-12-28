# Chef Alan Cefai website: rules for AI agents

Finished Astro website for a Maltese private chef. He works in Malta and moves to West Cork, Ireland, in January 2027. Your job is usually a small change. Do only what the user asks. Do not redesign or rewrite files that work.

The user may write in Bangla or Banglish. Answer in the same language, in short and simple words. Website text is always British English.

## Where to change things
| Change | File |
|---|---|
| Phone, email, social links, button labels, number cards, training, press | `src/data/site.ts` |
| Services (cards and full pages), process steps, skills | `src/data/services.ts` |
| Dishes, categories, dish pages | `src/data/dishes.ts` |
| Reviews | `src/data/reviews.ts` |
| Shared questions and answers | `src/data/faqs.ts` |
| Gallery photos and filters | `src/data/gallery.ts` |
| West Cork and Malta pages | `src/data/locations.ts` |
| Header and footer links | `src/data/nav.ts` |
| Articles | `src/content/journal/*.md` |
| Photos | `src/assets/photos/` (use the file name without `.jpg`) |
| Colours, fonts, spacing | `src/styles/tokens.css` |
| Buttons, cards, headings, grids | `src/styles/base.css` |
| Home page order | `src/pages/index.astro` |
| Home sections | `src/components/home/` |
| Sections used on many pages | `src/components/sections/` |
| Header, footer, WhatsApp button, cookie box | `src/components/layout/` |
| Animations | `src/scripts/motion.ts` |
| Smooth wheel scrolling | `src/scripts/smooth.ts` |
| Enquiry form | `src/components/sections/EnquiryForm.astro`, `src/scripts/forms.ts` |
| SEO tags | `src/layouts/Base.astro`; hidden data for Google: `src/data/schema.ts` |
| Domain, form key, Google Tag Manager | `.env` (copy `.env.example`) |

`robots.txt`, `llms.txt`, the sitemap, menus, footer links and FAQ data for Google update on their own from the data files. Do not edit them by hand.

## Common jobs
- **Hide a service:** set `published: false` in `services.ts`. Check that no other service lists it in `related` (missing ones are skipped).
- **Add a dish:** add the photo, copy a block in `dishes.ts`, then change every field. Add a `page` block only if there is enough true text for a full page.
- **Change a photo:** replace the file and keep the name. Update the `alt` text where the photo is used.
- **Add an article:** copy an `.md` file. Fill in every field at the top. The file name becomes the web address.
- **After his move to Ireland:** update `availability`, `baseTown` and `baseCountry` in `site.ts`, then search for "January 2027" in `src`.
- **After a real content change:** update `lastUpdated` in `site.ts`. Leave it alone for small code or design fixes.
- **Never change a page address** unless asked. If you must, add a redirect in `astro.config.mjs`.

## Facts and honesty
- Never invent prices, awards, reviews, client names, guest numbers, reply times, certificates or insurance.
- Copy reviews word for word and link the source. No stars. No Review or AggregateRating data.
- Never write "allergen free". A guest with a severe allergy must speak to Chef Alan before booking.
- No AI pictures of food or of the chef. Use real photos only.
- If a fact is missing, leave it out and add it to `CLIENT-TODO.md`.

## Writing style
- First person ("I plan the menu") on sales text. Third person in short answers and FAQs, so AI tools can quote them.
- Short sentences and real ingredients. No em dashes, no emoji.
- Avoid: elevate, unforgettable, culinary journey, bespoke, passion, indulge, nestled, tantalise.
- Main button: "Book Chef Alan". Second button: "See the Menus". Do not invent other labels for them.

## Design rules
- Use the variables in `tokens.css`. Do not type new colours into components.
- `--gold` is for icons, lines and large headings. Small gold text uses `--gold-text`.
- Every change must work in light and dark mode, at 390, 820 and 1440 px.
- Animations stop with `prefers-reduced-motion`. All content must be visible without JavaScript.
- Plain CSS and small TypeScript files only. Do not add React, Tailwind or animation libraries.

## SEO rules for a new or changed page
- One H1. Unique title (up to 62 characters) and description (105 to 158 characters).
- Start with a direct answer of 40 to 60 words. Use real questions as headings in articles.
- Use `Base.astro` with `crumbs`, and `faqs` when the page shows FAQs. Links end with `/`.
- One main topic per page. Do not copy text between service or location pages.

## Before you finish
1. Use Node 24.
2. Run `npm run build` and fix every error.
3. Open the changed pages at phone, tablet and desktop width.
4. Tell the user which files changed and what is still open.

## Publishing (GitHub and Vercel)
- Repository: `https://github.com/aslam-web-lab/Chef-Alan-Cefai-Website.git`, branch `main`. Vercel publishes every push to `main`.
- When the user asks for a change, make it, pass every check above, then commit and push to `main`. If the user says "do not publish", stop before the commit.
- Never push when `npm run build` fails. Never force-push.
- Commit with the user's own Git name and email. Do not add a `Co-authored-by` line or an AI name: Vercel can block those commits.
- Never commit `.env`, keys, `node_modules`, `dist` or `CLIENT-TODO.md`.
- To undo a published change, use `git revert` on that commit and push.
