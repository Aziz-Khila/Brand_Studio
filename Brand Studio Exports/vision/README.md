# Vision

The online store of Vision, built with [Next.js](https://nextjs.org).

## Run it locally

Requires [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Put it online

The simplest host is [Vercel](https://vercel.com): push this folder to a GitHub repository, choose
"Add New Project" on Vercel, import the repository and keep the default settings.
Any host that runs Next.js works too (`npm run build` then `npm start`).

## Where things live

| What | File |
| --- | --- |
| Name, colors, fonts, menu, footer, search & sharing | `src/brands/vision/brand.json` |
| Texts (tagline, manifesto, ticker, newsletter) and social links | `src/brands/vision/content.json` |
| Products (names, prices, colors, sizes, size guides) | `src/brands/vision/products.json` |
| Logo, icons and product photos | `public/brands/vision/` |

Edit a file, save, and the site updates (reload the page while `npm run dev` is running).
Product photos are transparent PNGs in a 640×760 frame.
