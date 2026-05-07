# Echo

**Preview the chemistry before the match.**

Echo is a dating platform feature that lets users experience conversational chemistry before emotional investment. Instead of matching first and chatting later, users can chat with an AI simulation grounded in a potential match's personality, communication style, humor, values, and sample messages.

---

## Product thesis

Most dating apps create emotional investment before you know whether two people can actually talk. Echo flips this: you get a low-stakes compatibility preview first. If the simulated conversation feels flat, you save yourself the emotional energy. If it sparks, you go in with more context and confidence.

The simulation is explicitly not impersonation. It is framed throughout as a "compatibility preview based on profile context" — transparent, opt-in, and clearly artificial.

---

## MVP user flow

1. **Browse profiles** — two seeded personas are pre-loaded (Maya and Alex)
2. **Open a profile** — click "Start Compatibility Preview"
3. **Chat** — have a real text-style conversation with the AI simulation
4. **Analyze** — after 3+ exchanges, the "Analyze Compatibility" button unlocks
5. **Read the report** — get a structured compatibility report with a score, dimension analysis, and a suggested opening message

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui |
| AI | OpenAI `gpt-4o-mini` |
| Storage | In-memory (dev) / Supabase (prod) |
| Deployment | Vercel-ready |

---

## Architecture overview

```
app/
  page.tsx                      Landing page
  personas/
    page.tsx                    Browse simulated profiles
    create/page.tsx             Create a new persona
  chat/[sessionId]/page.tsx     Chat simulator
  compatibility/[sessionId]/    Compatibility report
  api/
    personas/route.ts           GET /api/personas, POST /api/personas
    personas/[id]/route.ts      GET /api/personas/:id
    sessions/route.ts           POST /api/sessions
    sessions/[id]/route.ts      GET/PUT /api/sessions/:id
    chat/route.ts               POST /api/chat
    analyze/route.ts            POST /api/analyze

lib/
  types.ts                      TypeScript interfaces
  storage.ts                    In-memory data store (global Map)
  openai.ts                     OpenAI client
  prompts.ts                    System prompt builders
  seed-data.ts                  Maya and Alex seed personas

components/
  PersonaCard.tsx               Profile card (full + compact)
  PersonaForm.tsx               Persona creation form
  ChatWindow.tsx                iMessage-style chat interface
  MessageBubble.tsx             Individual message bubble
  CompatibilityReport.tsx       Score + dimension cards
```

---

## AI prompt strategy

### Chat simulation

Each message in the chat sends:
1. A **system prompt** that describes the persona in detail — bio, interests, values, communication style, humor style, dating intent, and sample messages.
2. The full **conversation history** so the AI stays consistent.

The system prompt explicitly frames the AI as a compatibility simulator, not an impersonator, and instructs it to:
- Match the persona's communication style and humor
- Keep responses short and text-message-like
- Ask follow-up questions
- Never claim to be a real person

Model: `gpt-4o-mini` (fast, cheap, good at conversational generation)
Temperature: `0.85` (enough variation to feel natural)

### Compatibility analysis

After the conversation, a single prompt sends the full conversation plus persona context and asks for a JSON analysis. The prompt uses `response_format: { type: 'json_object' }` to guarantee parseable output.

Temperature: `0.4` (more deterministic for the analysis)

---

## Safety framing

Echo avoids "AI clone" or "digital twin" language everywhere. UI copy uses:
- "Simulated conversation"
- "Compatibility preview"
- "Based on profile context"
- "This is an approximation, not the real person"

A small disclaimer is shown on every persona card and in the chat sidebar.

---

## Local setup

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment

```bash
cp .env.example .env.local
# Add your OPENAI_API_KEY
```

### 3. Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Two seeded personas (Maya and Alex) are pre-loaded — no data entry required for a demo.

---

## Supabase setup (optional)

The app works with in-memory storage by default. To persist data across restarts:

### Create tables

```sql
create table personas (
  id text primary key,
  name text not null,
  age integer not null,
  short_bio text,
  interests text[],
  values text[],
  communication_style text,
  humor_style text,
  sample_messages text[],
  dating_intent text,
  dealbreakers text[],
  created_at timestamptz default now()
);

create table chat_sessions (
  id text primary key,
  persona_id text references personas(id),
  messages jsonb default '[]',
  compatibility_summary jsonb,
  created_at timestamptz default now()
);
```

### Add env vars

```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
```

The storage layer (`lib/storage.ts`) is designed to be swapped — replace the Map operations with Supabase client calls.

---

## Demo walkthrough (5 min)

1. **Problem** — dating apps create emotional investment before knowing if you can talk
2. **Browse profiles** — show Maya and Alex seeded personas
3. **Open Maya** — start a compatibility preview
4. **Chat** — send 3-4 messages, show AI responding in Maya's voice
5. **Analyze** — click "Analyze Compatibility", show the report
6. **Code tour** — show `lib/prompts.ts` (AI strategy), `app/api/chat/route.ts` (clean API), `components/ChatWindow.tsx` (state management)

---

## Future improvements

- **Real consent flow** — user consent before their profile is used for simulation
- **Verified interaction data** — ground simulations in actual message samples (with permission)
- **Voice note modeling** — simulate voice/pacing, not just text
- **Embedding-based matching** — semantic similarity for compatibility scoring
- **Feedback loop** — learn from real conversations to improve simulations
- **Privacy controls** — right to deletion, simulation opt-out
- **Multi-turn memory** — personas that remember context across sessions
- **Supabase persistence** — full production-grade storage layer
