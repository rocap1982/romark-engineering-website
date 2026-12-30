# SEO (Always Apply)

Rob, 22/11/2026: improving Google ranking is one of the site's main objectives. Bake it into every change, do not bolt it on afterwards.

## Every change

- **URLs**: never change or delete a live page's slug without a server-side 301 to its closest replacement. Old engineeringessex.co.uk slugs are listed in `docs/redirects/engineeringessex-301-map.csv` — keep them.
- **Titles and meta descriptions**: each page names its main search term (service + Essex) once; meta descriptions stay under about 155 characters.
- **Internal links**: link related pages to each other (service ↔ sub-service ↔ location pages).
- **Sitemap dates**: after changing page text, run `npm run build && npm run dates`. CI checks this.
- **Published tolerance**: laser cutting is +/- 0.2mm (Rob, 30/12/2026).
- **Structured data**: keep the LocalBusiness, Service and FAQPage JSON-LD accurate when content changes.

## Photos

- **Clean up every photo Rob sends** (Rob, 30/12/2026), without being asked: rotate and straighten, crop tight to the work, correct the brightness, and remove background clutter. Crop or blur out customer names, drawings, screens and other companies' signs. Never alter the part itself (shape, finish, marks, colour). Look at the result before publishing.
- **Filename**: lowercase, hyphens, describes the photo in search terms: `<process>-<material>-<part>.jpg`, e.g. `cnc-milled-stainless-steel-slotted-blocks.jpg`. No camera names (`IMG_4961`), no stuffing (no "essex" in every filename).
- **Alt text**: one plain sentence saying what the photo shows: process, material, part, and the machine where known and true. Location at most once per page.
- **Size**: 1600 px long edge, JPEG quality 80, EXIF (incl. GPS) stripped.
- **After adding a photo**: run `npm run images` (replacing a photo: `npm run images -- <filename>`, or phones keep the old one), and show it with `src/components/Photo.astro`.
- **Photos of Rob** (Rob, 30/12/2026): fine on the site, but sparingly, never weighted towards them. Currently one, in the Gallery workshop section (`warehouse-workshop.jpg`).
- **Page banners** (Rob, 30/12/2026): every page uses the same looped workshop video, built into `src/components/Hero.astro`.
- **Evidence only**: material, machine and process come from Rob or a document, never guessed. If not known, leave it out of the filename and alt text.

Follow Google's own guidance (Search Central: image SEO, helpful content). Write for people first.
