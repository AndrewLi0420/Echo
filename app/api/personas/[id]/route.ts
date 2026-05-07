import { NextRequest, NextResponse } from 'next/server';
import { getPersona } from '@/lib/storage';

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const persona = getPersona(id);
  if (!persona) {
    return NextResponse.json({ error: 'Persona not found' }, { status: 404 });
  }
  return NextResponse.json({ persona });
}
