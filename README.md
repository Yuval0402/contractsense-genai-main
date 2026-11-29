# ContractSense

ContractSense is a web app for reviewing PDF contracts. Sign in with Clerk,
upload a PDF, and get an AI-generated clause review with risk levels, plain
English explanations, a summary, a downloadable report, and a chat grounded in
the contract text. Analysis is an aid to review, not legal advice.

## Requirements

- Node.js 20.9 or newer
- A Clerk application
- A Supabase project with the Clerk third-party authentication integration
- A Google AI Studio API key with access to Gemini

## Local setup

1. Install dependencies with `npm ci`.
2. Copy `.env.example` to `.env.local` and fill in the Clerk, Supabase, database,
   and Google AI values.
3. In the Clerk dashboard, configure Supabase as a third-party integration and
   make sure session tokens include the `role: authenticated` claim.
4. In Supabase, enable Clerk under **Authentication > Third-Party Auth**. Use
   the same Clerk instance domain in `supabase/config.toml` for local CLI use.
5. Link the Supabase CLI to your project and apply the migrations with
   `supabase db push`. The migrations create the tables, row-level security
   policies, and the private `documents` storage bucket.
6. Start the app with `npm run dev` and open <http://localhost:3000>.
   Sign in, then use **Open Workspace** or visit `/contracts` to upload a PDF.

Uploads are limited to one PDF at a time and 10 MB per file. Stored documents
remain in your account until you delete them. The workspace and database
queries are scoped to the signed-in Clerk user with Supabase row-level security.

## Production deployment

Set the variables from `.env.example` in your hosting provider. In Vercel, add
them to the environments where the app will run, then redeploy. Configure the
production Clerk domain in the Supabase third-party auth settings. The local
`supabase/config.toml` domain is only used by the Supabase CLI. If you already
set `GOOGLE_GEMINI_MODEL` to an older model, change it to a currently supported
model such as `gemini-3.8-flash` before redeploying.

## Useful commands

- `npm run dev` — start the development server
- `npm run lint` — run ESLint
- `npm run build` — create a production build
- `npm run db:push` — apply the Drizzle schema directly to `DATABASE_URL`

The app uses Next.js, Clerk, Supabase Storage and Postgres, Drizzle ORM, and
Gemini for clause extraction, risk review, summaries, embeddings, and contract
chat. See `src/lib/db/schema.ts` and `supabase/migrations/` for the data model.
