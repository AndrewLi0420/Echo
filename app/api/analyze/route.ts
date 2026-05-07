import { NextRequest, NextResponse } from 'next/server';
import { getSession, getPersona, updateSession } from '@/lib/storage';
import { getAIClient, MODEL } from '@/lib/ai';
import { buildAnalysisPrompt } from '@/lib/prompts';
import { CompatibilityReport } from '@/lib/types';

export async function POST(req: NextRequest) {
  const { sessionId } = await req.json();

  const session = getSession(sessionId);
  if (!session) {
    return NextResponse.json({ error: 'Session not found' }, { status: 404 });
  }

  const persona = getPersona(session.personaId);
  if (!persona) {
    return NextResponse.json({ error: 'Persona not found' }, { status: 404 });
  }

  if (session.messages.length < 5) {
    return NextResponse.json(
      { error: 'Need at least 5 messages before analyzing compatibility' },
      { status: 400 }
    );
  }

  const response = await getAIClient().models.generateContent({
    model: MODEL,
    config: {
      temperature: 0.4,
      maxOutputTokens: 4096,
      responseMimeType: 'application/json',
    },
    contents: [{ role: 'user', parts: [{ text: buildAnalysisPrompt(persona, session.messages) }] }],
  });

  const raw = response.text ?? '{}';
  // Extract the outermost JSON object — handles markdown fences and any leading text
  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) {
    console.error('Gemini analyze response:', raw);
    return NextResponse.json({ error: 'Failed to parse compatibility report' }, { status: 500 });
  }
  const report: CompatibilityReport = JSON.parse(match[0]);

  updateSession(sessionId, { compatibilitySummary: report });

  return NextResponse.json({ report });
}
