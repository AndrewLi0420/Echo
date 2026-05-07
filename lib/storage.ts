import { UserPersona, ChatSession } from './types';
import { seedPersonas } from './seed-data';

// Global store persists across hot reloads in Next.js dev mode
const g = global as typeof globalThis & {
  echoPersonas?: Map<string, UserPersona>;
  echoSessions?: Map<string, ChatSession>;
};

if (!g.echoPersonas) {
  g.echoPersonas = new Map(seedPersonas.map((p) => [p.id, p]));
}
if (!g.echoSessions) {
  g.echoSessions = new Map();
}

const personas = g.echoPersonas;
const sessions = g.echoSessions;

// Persona operations
export function getPersonas(): UserPersona[] {
  return Array.from(personas.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getPersona(id: string): UserPersona | null {
  return personas.get(id) ?? null;
}

export function createPersona(persona: UserPersona): UserPersona {
  personas.set(persona.id, persona);
  return persona;
}

// Session operations
export function getSession(id: string): ChatSession | null {
  return sessions.get(id) ?? null;
}

export function createSession(session: ChatSession): ChatSession {
  sessions.set(session.id, session);
  return session;
}

export function updateSession(id: string, updates: Partial<ChatSession>): ChatSession | null {
  const session = sessions.get(id);
  if (!session) return null;
  const updated = { ...session, ...updates };
  sessions.set(id, updated);
  return updated;
}
