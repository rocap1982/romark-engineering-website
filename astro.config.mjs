import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';
import tailwindcss from '@tailwindcss/vite';

// Real content-change dates, maintained by scripts/page-dates.mjs
const pageDates = JSON.parse(readFileSync('./src/data/page-dates.json', 'utf8'));

export default defineConfig({
  site: 'https://romarkengineering.co.uk',
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  integrations: [sitemap({
      serialize(item) {
        const date = pageDates[new URL(item.url).pathname]?.date;
        return date ? { ...item, lastmod: date } : item;
      },
    })],
  vite: {
    plugins: [tailwindcss()]
  }
});
