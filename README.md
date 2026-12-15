# Mira - Interactive World Portfolio Nuxt.js Template

Scroll-driven 2D side-scrolling interactive portfolio template built with **Nuxt 4, Vue 3, TypeScript, Tailwind CSS v4, SCSS, and HTML5 Canvas**.

## 1. Quick Start

```bash
bun install
bun run dev       # Start local dev server (http://localhost:3000)
bun run generate  # Static Jamstack export in .output/public
bun run preview   # Preview static export locally
bun run scss      # Compile app/assets/scss/main.scss -> app/assets/css/custom.css
```

Deploy `.output/public` to **Vercel**, **Netlify**, **Cloudflare Pages**, **GitHub Pages**, or any static hosting provider.

## 2. Production Checklist: What to Replace

All site copy, projects, skills, FAQs, social links, Open Graph tags, Twitter Cards, Schema.org JSON-LD (`WebSite`, `ProfilePage`, `Person`, `BreadcrumbList`, `ItemList`, `FAQPage`), `/robots.txt`, `/sitemap.xml`, and `/llms.txt` are generated automatically from **`config/themeConfig.json`**.

Before deploying your site:

1. **`config/themeConfig.json` -> `seo`**:
   - Replace `"url": "https://example.com/"` with your live domain (updates canonical links, Schema.org `@id`/`url`, `/sitemap.xml`, `/robots.txt`, and `/llms.txt`).
   - Update `title`, `description`, `siteName`, `ogImage` (`https://yourdomain.com/og-image.png`), `ogImageAlt`, `locale`, `twitterHandle`, `author`, `keywords`, and `services`.
2. **`config/themeConfig.json` -> `identity`**:
   - Update `brandText` (header/footer logo text), `greetingBig`, `eyebrow`, `name`, `role`, `tagline`, `languages`, `personality`, `pillars`, and `archive`.
3. **`config/themeConfig.json` -> `projects`, `skills`, `faqs`**:
   - Replace the sample projects, skills, and FAQ items with your own work. The road and scroll track scale automatically.
4. **`config/themeConfig.json` -> `cta` & `contacts`**:
   - Set `cta.url` / `cta.label` and your `email`, `upwork`, `github`, `linkedin`, `twitter`, and `themeforest` links (set unused links to `""` to hide them).
5. **`config/themeConfig.json` -> `demo.enabled`**:
   - Keep `"enabled": false` for production (`?preview=1` still lets you open the Live Customizer Drawer anytime).
6. **`public/` Brand Assets**:
   - Replace `public/og-image.png` (`1200x630`), `public/favicon.ico`, `public/favicon.svg`, and `public/apple-touch-icon.png` (`180x180`).

For full reference tables covering all 7 character presets, 14+ cat/dog breeds, extra animal companions, and 6 weather modes, open `documentation/index.html` included in the download package.
