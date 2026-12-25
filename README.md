# Aqila Kresna Arrafi — Portfolio

Personal engineering portfolio redesigned with a **Vercel Geist** visual system (Dark Mode default with Light Mode toggle), built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

Live domain: [`https://www.kresnarrafi.my.id/`](https://www.kresnarrafi.my.id/)

## Structure

```text
app/
  layout.tsx        # Geist & Geist Mono fonts, SEO metadata, zero-FOUC theme script
  page.tsx          # Main page composition + JSON-LD structured data
  globals.css       # Vercel Geist dark/light tokens, grid, spotlight & reveal animations
  robots.ts         # Static robots.txt generator
  sitemap.ts        # Static sitemap.xml generator
src/
  data/
    portfolio.ts    # Single source of truth for profile, photos, experience, projects & CV data
    seo.ts          # Metadata & ProfilePage structured data
  components/
    layout/         # Navbar (scrollspy + ⌘K search) & Footer
    sections/       # Hero, About (+ Bento Gallery), Experience, Projects (+ previews), Skills, Education & Contact
    ui/             # Reveal, SpotlightCard, GridCrosshairs, ThemeToggle, CommandPalette, PhotoLightbox, CopyEmailButton
public/
  photos/           # Curated portraits and campus/lab photography
  projects/         # Browser hero previews & hardware CAD renders
  cv/               # Downloadable PDF CV
  og.png            # OpenGraph preview image
scripts/
  deploy-vps.sh     # Static export build + rsync deploy to VPS Nginx
```

## Development

```bash
pnpm install
pnpm dev
```

## Validation

```bash
pnpm typecheck
pnpm lint
pnpm build:export
```

## Deploy to VPS

The live site is served statically by Nginx at `/var/www/kresnarrafi.my.id` on `191.222.39.231` (SSH port `20184`, key `~/.ssh/kresna-vps`).

Using the included script:

```bash
pnpm deploy:vps
```

Or run the steps directly:

```bash
PORTFOLIO_STATIC_EXPORT=1 pnpm build
rsync -avz --delete -e "ssh -i ~/.ssh/kresna-vps -p 20184" out/ aqil4rrafi@191.222.39.231:~/out/
ssh -t -i ~/.ssh/kresna-vps -p 20184 aqil4rrafi@191.222.39.231 \
  "sudo rsync -a --delete --chown=root:root --chmod=D755,F644 --exclude='.*' ~/out/ /var/www/kresnarrafi.my.id/"
```

## Editing Content

Update [`src/data/portfolio.ts`](src/data/portfolio.ts) to edit profile info, photos, experience, projects, skills, education, achievements, or search records.
