# bobpham.com

Personal portfolio, styled as a terminal window. Next.js, Tailwind and markdown.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
```

## Check

```bash
npm run check        # lint, typecheck, unit tests
npm run test:e2e     # builds and runs browser tests
npx playwright install chromium   # once, before the first browser test run
```

## Content

- `content/projects/<slug>.md`: one file per project. `link` must equal `<slug>`.
- `content/experience/<slug>.md`: job write-ups. The summary rows live in `components/JobHistory.tsx`.
- `content/aboutme.md`: the about page.
- `content/blog/`: posts.

## Font

JetBrainsMono Nerd Font (OFL, see `app/fonts/OFL.txt`), subsetted by `scripts/subset-font.sh`.
To use a new icon, add it to `components/Icon.tsx` and rerun the script.
