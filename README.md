# Omnaad Studio website

One static page, `public/index.html`, for Omnaad Studio, an experiential design studio in Pune for restaurants, cafés, bars and hotels.

- **Landing** (frozen): OMNAAD STUDIO at top centre, the symbol, "Experience · Ambience · Design" and the Founder's Note, inside a hairline frame. On phones it becomes a portrait card.
- **Below it, one scroll:** II The five senses · III What we design (permanent and ephemeral) · IV How we work · V The studio · Contact.
- **Look:** taken from the Omnaad one-pagers. Paper `#FBF8F0` with grain, ink `#1E1A18`, umber `#8A5A3C`, Cormorant Garamond and EB Garamond. All styles are inline in `index.html`. `symbol.svg` is the ink-and-red Omnaad symbol.
- **Contact:** omnaad.studio@gmail.com, Pune.
- **Hosting:** Cloudflare Workers static assets (free), set up in `wrangler.jsonc`. Connect this repo in Cloudflare Workers Builds and every push to `main` deploys.

## Design inspiration

Section III on the home page has six tiles: Restaurant, Café, Hotel, Boutique Offices, Retail and Objects. Every tile opens the same endless gallery, `inspiration.html?c=<key>`. The clicked category comes first and the other five follow, each starting with a quiet chapter heading. Clicking an image opens a full-screen viewer.

The images are Anish's Cosmos collections, sorted into `public/inspiration/<key>.json` (`[{"src","title","source"}]`) and loaded from cdn.cosmos.so. The master lists are in project files under `omnaad-website/inspiration-images/`.
