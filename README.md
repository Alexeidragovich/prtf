# Ahmed El-tayeb Yosof - Security Portfolio
Next.js 14 (App Router), TypeScript, Tailwind, Supabase, Framer Motion.

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in your values.
3. In Supabase, open SQL Editor and run `supabase/schema.sql` (creates tables, RLS, and seeds the 4 projects).
4. Put your CV at `public/cv.pdf`.
5. `npm run dev` and open http://localhost:3000

## Deploy on Vercel
1. Push the folder to GitHub.
2. On vercel.com choose "Add New Project" and import the repo.
3. Add the four variables from `.env.example` under Environment Variables.
4. Click Deploy. Every push to `main` redeploys.

## Security notes
- Only the anon key is used. RLS allows public reads on `projects` and public inserts on `messages`; nobody can read messages except you in the Supabase dashboard.
- Add projects from the Supabase Table Editor, or log in as an authenticated user.
- Security headers are set in `next.config.mjs`.
