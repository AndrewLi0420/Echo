# Echo — CLAUDE.md

## What this is

Dating platform feature MVP. Users chat with an AI simulation of a potential match before deciding to connect. Framed as a "compatibility preview" — never as impersonation. Built for demo/pitch use.

## Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS v4 + shadcn/ui (base-ui backed — no `asChild` prop on Button)
- Google Gemini API via `@google/genai` SDK — no OpenAI dependency
- In-memory storage (module-level global Maps, persists across hot reloads in dev)
- No auth, no payments, no real matching

## Project structure

```
app/
  page.tsx                        Landing page (server component)
  personas/page.tsx               Browse personas (client, fetches /api/personas)
  personas/create/page.tsx        Create persona form (server shell, client form)
  chat/[sessionId]/page.tsx       Chat page (client)
  compatibility/[sessionId]/page  Compatibility report (client)
  api/personas/route.ts           GET list, POST create
  api/personas/[id]/route.ts      GET single
  api/sessions/route.ts           POST create session
  api/sessions/[id]/route.ts      GET, PUT update
  api/chat/route.ts               POST — calls Gemini, returns assistant message
  api/analyze/route.ts            POST — calls Gemini, returns CompatibilityReport JSON

lib/
  types.ts        UserPersona, ChatMessage, ChatSession, CompatibilityReport
  storage.ts      In-memory store using global Maps (survives HMR)
  ai.ts           Gemini client (lazy init) + MODEL constant
  prompts.ts      buildChatSystemPrompt(), buildAnalysisPrompt()
  seed-data.ts    Maya (21) and Alex (22) — pre-loaded on startup

components/
  PersonaCard.tsx         Full card + compact sidebar variant
  PersonaForm.tsx         Controlled form, POSTs to /api/personas
  ChatWindow.tsx          iMessage-style, manages messages in state
  MessageBubble.tsx       User = right/rose, assistant = left/white
  CompatibilityReport.tsx Score + 3 dimension cards + friction + opener
```

## Key decisions

**Storage:** Module-level `global.echoPersonas` / `global.echoSessions` Maps. Works in dev with no config. Not suitable for production serverless — swap for Supabase calls in `lib/storage.ts`.

**AI client:** `lib/ai.ts` exports `getAIClient()` (lazy, so build doesn't require the key) and `MODEL = 'gemini-2.5-flash'`. Both API routes import from here.

**Chat route:** Maps `role: 'assistant'` → `role: 'model'` when building the Gemini contents array (Gemini's convention). System prompt goes in `config.systemInstruction`.

**Analyze route:** Uses `responseMimeType: 'application/json'` + `maxOutputTokens: 4096`. Extracts JSON with `/\{[\s\S]*\}/` regex in case Gemini adds markdown fences despite the MIME type.

**Button-as-link:** shadcn's Button here uses `@base-ui/react/button` which has no `asChild`. Use `<Link className="...">` with inline Tailwind for all nav CTAs.

**Analyze gate:** Requires 6 messages (3 exchanges) before the button unlocks.

## Env vars

```
GEMINI_API_KEY=   # required — get free key at aistudio.google.com
```

## Running locally

```bash
npm install
# add GEMINI_API_KEY to .env.local
npm run dev
```

Two personas (Maya, Alex) are seeded at startup — demo works immediately.
