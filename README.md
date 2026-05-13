# LLM SEO Playbook

A 7-step interactive HTML playbook for ranking in AI search (ChatGPT, Perplexity, Claude). Built as a multi-vertical template system — one template, unlimited vertical-specific deployments.

## How it works

```
template.html          ← master template with {{VARIABLE}} placeholders
configs/
  base.json            ← default values, all other configs extend this
  hair-salons.json     ← overrides for hair salon vertical
  plumbers.json        ← overrides for plumbing vertical
  electricians.json
  car-detailers.json
  window-tinters.json
build.js               ← generates dist/[vertical]/index.html for each config
dist/                  ← generated output, deploy these
```

## Quick start

```bash
# Install (no dependencies — pure Node.js)
git clone https://github.com/yourusername/llm-seo-playbook
cd llm-seo-playbook

# Build all verticals
node build.js

# Build one vertical
node build.js hair-salons

# List available verticals
node build.js --list
```

Output lands in `dist/[vertical]/index.html`.

## Adding a new vertical

1. Create `configs/your-vertical.json`
2. Set `"_extends": "base.json"` at the top
3. Override only the keys you want to change
4. Run `node build.js your-vertical`

Minimum viable config (everything else inherits from base):

```json
{
  "_extends": "base.json",
  "PAGE_TITLE": "LLM SEO Playbook for [Vertical]",
  "SIDEBAR_EYEBROW": "[Vertical] SEO",
  "SIDEBAR_TITLE": "Get Found in AI Search",
  "VERTICAL_NAME": "[vertical name]",
  "COLOR_ACCENT": "#hexcode",
  "COLOR_ACCENT_BG": "rgba(r,g,b,0.08)",
  "QUERY_UNAWARE": "\"[problem-stage query]\"",
  "QUERY_PROBLEM": "\"[category-stage query]\"",
  "QUERY_SOLUTION": "\"[comparison-stage query]\"",
  "QUERY_BRANDED": "\"[branded query]\""
}
```

## Deploying

Each `dist/[vertical]/index.html` is a fully self-contained file. Deploy options:

**Netlify Drop** — drag the folder to app.netlify.com/drop → live URL in 30 seconds

**Netlify CLI** (recommended for multiple verticals):
```bash
npm install -g netlify-cli
netlify deploy --dir=dist/hair-salons --prod
```

**Vercel**:
```bash
npm install -g vercel
cd dist/hair-salons && vercel --prod
```

**GitHub Pages** — push to repo, point Pages at `/dist` folder

## Customizable variables

| Variable | What it changes |
|---|---|
| `PAGE_TITLE` | Browser tab + SEO title |
| `OG_TITLE` / `OG_DESCRIPTION` | Social share preview |
| `OG_IMAGE_URL` | Social share image (create a 1200×630 per vertical) |
| `CANONICAL_URL` | Canonical link tag |
| `SIDEBAR_EYEBROW` | Top-left category label |
| `SIDEBAR_TITLE` | Top-left heading |
| `VERTICAL_NAME` | Woven into step body copy |
| `COLOR_ACCENT` | Primary accent color (buttons, highlights, progress) |
| `COLOR_BG` / `COLOR_SURFACE` | Dark background shades |
| `STAT_*` | The three intro stats on step 1 |
| `ENTITY_TARGET_CUSTOMER` | Entity definition template example |
| `QUERY_UNAWARE/PROBLEM/SOLUTION/BRANDED` | Buyer awareness table examples |

## Roadmap

- [ ] GitHub Actions to auto-build on config push
- [ ] OG image generator per vertical
- [ ] Email capture gate (Netlify Forms or Tally embed)
- [ ] Analytics embed per vertical (Plausible snippet)
- [ ] Additional verticals: landscapers, HVAC, dentists, real estate agents

## License

MIT — use it, fork it, sell it.
