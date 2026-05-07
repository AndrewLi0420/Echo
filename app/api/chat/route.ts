import { NextRequest, NextResponse } from 'next/server';
import { getSession, getPersona, updateSession } from '@/lib/storage';
import { getAIClient, MODEL } from '@/lib/ai';
import { buildChatSystemPrompt } from '@/lib/prompts';
import { ChatMessage } from '@/lib/types';

export async function POST(req: NextRequest) {
  const { sessionId, content } = await req.json();

  const session = getSession(sessionId);
  if (!session) {
    return NextResponse.json({ error: 'Session not found' }, { status: 404 });
  }

  const persona = getPersona(session.personaId);
  if (!persona) {
    return NextResponse.json({ error: 'Persona not found' }, { status: 404 });
  }

  const userMessage: ChatMessage = {
    role: 'user',
    content,
    timestamp: new Date().toISOString(),
  };

  const updatedMessages = [...session.messages, userMessage];

  const response = await getAIClient().models.generateContent({
    model: MODEL,
    config: {
      systemInstruction: buildChatSystemPrompt(persona),
      temperature: 0.85,
      maxOutputTokens: 200,
    },
    // Gemini uses 'model' instead of 'assistant' for the AI role
    contents: updatedMessages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    })),
  });

  const replyContent = response.text ?? '';

  const assistantMessage: ChatMessage = {
    role: 'assistant',
    content: replyContent,
    timestamp: new Date().toISOString(),
  };

  const finalMessages = [...updatedMessages, assistantMessage];
  updateSession(sessionId, { messages: finalMessages });

  return NextResponse.json({ message: assistantMessage });
}
