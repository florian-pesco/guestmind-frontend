# GuestMind Frontend

Chat frontend for **GuestMind**, an AI concierge for hotels. Guests open a link on their phone and ask questions about the hotel and the area. Answers come from the hotel's own documents through the [guestmind-backend](https://github.com/florian-pesco/guestmind-backend) RAG service.

**Live demo:** <https://guestmind-frontend.vercel.app> (demo hotel)

## Features

- **Mobile-first chat UI:** message bubbles with Markdown rendering, a typing indicator, an auto-growing input, and fixes for iOS zoom, on-screen keyboards and Android viewport height.
- **Multi-tenant by subdomain:** each hotel gets its own subdomain (`<hotel>.guestmind.net`). The page reads the subdomain, looks up the hotel in the Supabase `tenants` table and sends its tenant ID with every question. Unknown hotels get a friendly error page.
- **Legal pages:** imprint (`/impressum`), privacy policy (`/datenschutz`) and terms of use (`/nutzung`), as required for a German-language service.
- **Analytics:** Vercel Analytics.

## How it works

```text
Guest opens https://<hotel>.guestmind.net
        |
        v
middleware.ts       puts the subdomain into ?tenant=
        |
        v
app/page.tsx        (server component) looks up the tenant in Supabase
        |
        v
ChatWindow          sends { message, tenantID } to POST <backend>/api/chat
        |
        v
MessageBubble       renders the answer as Markdown
```

## Tech stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, Headless UI, react-markdown, Axios, Supabase JS. Deployed on Vercel; a Dockerfile is included as well.

## Project structure

```text
src/
├── app/
│   ├── page.tsx             # tenant lookup, renders the chat
│   ├── layout.tsx           # global layout, metadata, analytics
│   ├── datenschutz/         # privacy policy
│   ├── impressum/           # imprint
│   └── nutzung/             # terms of use
├── components/
│   ├── ChatWindow.tsx       # chat state, sending, scrolling
│   ├── ChatHeader.tsx, Footer.tsx, InfoBubble.tsx, InfoModal.tsx
│   ├── MessageBubble.tsx, TypingIndicator.tsx
│   └── FileUploader.tsx     # document upload to the backend (admin use)
├── api/
│   ├── chat.ts              # POST /api/chat
│   └── upload.ts            # POST /api/upload
└── lib/supabase.ts          # Supabase client
middleware.ts                # subdomain → tenant
```

## Running locally

Prerequisites: Node.js 18+, a running [guestmind-backend](https://github.com/florian-pesco/guestmind-backend), and a Supabase project with a `tenants` table (`id`, `slug`, ...).

Create `.env.local`:

```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:8080
NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key>
```

Then:

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. On `localhost` the app always uses the `demo` tenant.

With Docker, keep `.env.local` in the folder when you build. Next.js reads the `NEXT_PUBLIC_` variables at build time.

```bash
docker build -t guestmind-frontend .
docker run -p 3000:3000 guestmind-frontend
```

## Status

A prototype built in summer 2025 and tested with a demo hotel. The hotel name in the chat header is still hard-coded rather than loaded from the tenant record, and there are no automated tests yet.
