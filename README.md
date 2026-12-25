# foundtechsolutions.com

The FoundTech company site: a static SvelteKit site, built and served by Netlify.

## Work on it

```bash
npm ci
npm run dev      # local copy
npm run build    # also fails on any link that leads nowhere
npm run check    # types
npm run lint
npm test         # the homepage wave's timing
```

Node 22.17 or newer.

## Where things are

| What | Where |
|---|---|
| Pages | `src/routes` |
| Shared parts: header, footer, hero, cards, form | `src/lib` |
| Colors, type, buttons, spacing | `src/app.css` |
| Company details, menu, pages search engines should skip | `src/lib/site.js` |
| Legal document versions | `src/lib/legal.js` |
| Homepage wave | `src/lib/wave` |
| Redirects and headers for Netlify | `_redirects`, `_headers` |

## Good to know

- **A new page** needs only its `+page.svelte` with an `<SEOHead>`. The sitemap finds it by itself. To keep a page out of
  search results, add it to `UNLISTED` in `src/lib/site.js`.
- **The contact form** is handled by Netlify Forms, which finds it in the built HTML. Renaming a field renames its column
  in Netlify. The local copy can't show whether Netlify stores a message; test that on a deploy preview.
- **Pictures** go through `<enhanced:img>`, which makes the sizes and formats. Commit one good original, cropped to what
  matters, and never one that shows a customer's data.
- **Analytics** runs only on the live address. Google counts page views by itself, so don't send them from the code.
