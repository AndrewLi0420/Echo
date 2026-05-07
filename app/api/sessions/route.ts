import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { createSession, getPersona } from '@/lib/storage';
import { ChatSession } from '@/lib/types';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { personaId } = body;

  const persona = getPersona(personaId);
  if (!persona) {
    return NextResponse.json({ error: 'Persona not found' }, { status: 404 });
  }

  const session: ChatSession = {
    id: uuidv4(),
    personaId,
    messages: [],
    createdAt: new Date().toISOString(),
  };

  const created = createSession(session);
  return NextResponse.json({ session: created }, { status: 201 });
}
