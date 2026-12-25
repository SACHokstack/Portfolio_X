# Portfolio

Personal site of Sachiv Chandramohan, AI engineer. Built with Next.js 15 (App Router), TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Edit it

Almost all content lives in `data/site.ts`: bio, jobs, projects, achievements and blog posts. The blog link in the navbar appears once `posts` has at least one entry.

- `app/`: one folder per page
- `components/`: navbar, footer, theme toggle and the cat (`CursorPet.tsx`)
