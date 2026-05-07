'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { UserPersona, ChatSession } from '@/lib/types';
import { PersonaCard } from '@/components/PersonaCard';
import { ChatWindow } from '@/components/ChatWindow';
import { Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ChatPage() {
  const router = useRouter();
  const { sessionId } = useParams<{ sessionId: string }>();

  const [session, setSession] = useState<ChatSession | null>(null);
  const [persona, setPersona] = useState<UserPersona | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const sessionRes = await fetch(`/api/sessions/${sessionId}`);
        if (!sessionRes.ok) throw new Error('Session not found');
        const { session } = await sessionRes.json();
        setSession(session);

        const personaRes = await fetch(`/api/personas/${session.personaId}`);
        if (!personaRes.ok) throw new Error('Persona not found');
        const { persona } = await personaRes.json();
        setPersona(persona);
      } catch {
        setError('Could not load this conversation. It may have expired.');
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, [sessionId]);

  async function handleAnalyze() {
    if (!session) return;
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: session.id }),
      });
      if (!res.ok) throw new Error('Analysis failed');
      router.push(`/compatibility/${session.id}`);
    } catch {
      setIsAnalyzing(false);
    }
  }

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center py-20 text-gray-400">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    );
  }

  if (error || !session || !persona) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <p className="text-gray-500">{error || 'Something went wrong.'}</p>
        <Link href="/personas" className="mt-4 inline-block text-sm text-rose-500 hover:underline">
          Back to profiles
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Sidebar */}
      <aside className="hidden w-72 shrink-0 flex-col border-r border-gray-100 bg-white p-5 lg:flex">
        <Link
          href="/personas"
          className="mb-5 inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All profiles
        </Link>
        <div className="mb-4">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Compatibility preview
          </p>
          <h2 className="mt-0.5 text-lg font-semibold text-gray-900">{persona.name}</h2>
        </div>
        <PersonaCard persona={persona} compact />
      </aside>

      {/* Chat area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Mobile header */}
        <div className="flex items-center gap-3 border-b border-gray-100 bg-white px-4 py-3 lg:hidden">
          <Link href="/personas" className="text-gray-400 hover:text-gray-700">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <p className="font-medium text-gray-900 text-sm">{persona.name}</p>
            <p className="text-xs text-gray-400">Compatibility preview</p>
          </div>
        </div>

        <div className="flex flex-1 flex-col overflow-hidden bg-gray-50">
          <ChatWindow
            sessionId={session.id}
            persona={persona}
            initialMessages={session.messages}
            onAnalyze={handleAnalyze}
            isAnalyzing={isAnalyzing}
          />
        </div>
      </div>
    </div>
  );
}
