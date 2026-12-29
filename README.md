# Winter Web Development Foundation Tasks

| Task | Live URL |
|------|----------|
| Task 1 | https://github.com/PreetamKH/CGS_WebX_Winter_2026.git/task1/ |
| Task 2 | https://cgs-webx-winter-2026.netlify.app |
| Task 3 | https://cgs-webx-winter-2026-task3.netlify.app |
| Task 4 | https://cgs-webx-winter-2026-task4.netlify.app |
| Task 5 | https://task5-teal-gamma.vercel.app |

## Task 1: Portfolio
Personal portfolio built with semantic HTML, a Flexbox navbar and cards, and responsive CSS. No JavaScript.
Run locally: open `task1/index.html` in a browser.

## Task 2: Weather Viewer
Search a city or use your location to see live weather from the Open-Meteo API.
Built with HTML, CSS, and Vanilla JS (fetch, async/await).
Run locally: open `task2/index.html` with VS Code Live Server.

## Task 3: Show Explorer
Browse TV shows from the TVMaze API with search, genre filters and favorites saved in localStorage.
Built with React, Vite, and Tailwind CSS.
Run locally: `cd task3` , `npm install`, `npm run dev`.

## Task 4: Show Explorer (TypeScript)
The Task 3 app rebuilt with strict TypeScript: typed props, typed state and events, a discriminated union for loading/error/success, a generic `fetchJson<T>` helper, and a runtime-validated `useLocalStorage<T>` hook. No `any`.
Run locally: `cd task4`,`npm install`,`npm run dev`
and fixed task3 link of show explorer.

## Task 5: Expense Tracker (Next.js)
Full-stack app: add, edit, and delete expenses, with a spending summary by category.
- Next.js App Router with Server Components and Client Components
- Route Handlers for GET, POST, PATCH, DELETE
- Zod validation of every request on the server, with 400 errors
- Neon Postgres for storage
- Demo only: there is no login, so don't enter real financial data

Run locally:
1. `cd task5`
2. `npm install`
3. Copy `.env.example` to `.env.local` and put in your own Neon `DATABASE_URL`
4. Create the table (SQL is in `task5/schema.sql`)
5. `npm run dev`