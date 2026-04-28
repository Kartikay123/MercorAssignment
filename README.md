# Project M. — Kanban Clone

A pixel-faithful clone of the Mercor Project M. Figma design, built with **React + TypeScript + Vite**.
The board lets you drag cards between **To Do**, **On Progress**, and **Done** columns and is
fully responsive on mobile, tablet, and desktop.

## Features

- Pixel-accurate replica of the Figma design (sidebar, header, project board)
- Drag-and-drop powered by [`@dnd-kit`](https://dndkit.com/) — works with mouse, touch, and pointer
- Cards reorder within a column and move across columns; column counts update live
- Responsive layouts: 3 columns on desktop, 2 on tablet, 1 on mobile, with a slide-over drawer for the sidebar
- Custom SVG icon set, hand-tuned color tokens, Inter font family
- No backend — fully static; deploys anywhere

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # produces dist/
npm run preview  # serves the production build
```

## Deploy

The `dist/` directory is a static bundle. Three easy options:

### Vercel (recommended)

```bash
npm run build
npx vercel --prod
```

The included `vercel.json` configures the framework, build command, and SPA rewrite.

### Netlify

```bash
npm run build
npx netlify-cli deploy --prod --dir=dist
```

Or just drag the `dist/` folder onto <https://app.netlify.com/drop>. The included
`netlify.toml` configures the build settings if you connect a git repo.

### GitHub Pages

```bash
npm install --save-dev gh-pages
# add: "deploy": "gh-pages -d dist" to package.json scripts
npm run build && npm run deploy
```

## Project structure

```
src/
  components/
    Board.tsx          # DnD context, drag-overlay, cross-column move logic
    Column.tsx         # Droppable column with sortable list
    TaskCard.tsx       # Sortable card with tag, members, comments, files
    Sidebar.tsx        # Brand mark, nav, project list, "Thoughts Time" card
    Header.tsx         # Search, calendar/chat/bell icons, user block
    BoardHeader.tsx    # Title row, invite/avatars, filter/today, share/view toggle
    Icons.tsx          # All inline SVG icons
  data/
    initialData.ts     # Sample tasks, avatar URLs, card images
    types.ts           # TypeScript types for Column / TaskCard
  App.tsx              # Layout shell wiring sidebar + main column
public/
  mobile-design.svg    # Custom illustration for the Mobile App Design card
```
# MercorAssignment
