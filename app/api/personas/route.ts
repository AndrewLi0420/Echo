import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { getPersonas, createPersona } from '@/lib/storage';
import { UserPersona } from '@/lib/types';

export async function GET() {
  const personas = getPersonas();
  return NextResponse.json({ personas });
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  const persona: UserPersona = {
    id: uuidv4(),
    name: body.name,
    age: Number(body.age),
    shortBio: body.shortBio,
    interests: body.interests,
    values: body.values,
    communicationStyle: body.communicationStyle,
    humorStyle: body.humorStyle,
    sampleMessages: body.sampleMessages,
    datingIntent: body.datingIntent,
    dealbreakers: body.dealbreakers,
    createdAt: new Date().toISOString(),
  };

  const created = createPersona(persona);
  return NextResponse.json({ persona: created }, { status: 201 });
}
