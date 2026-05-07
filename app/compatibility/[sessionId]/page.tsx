'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { UserPersona, ChatSession, CompatibilityReport as ReportType } from '@/lib/types';
import { CompatibilityReport } from '@/components/CompatibilityReport';
import { Loader2, ArrowLeft, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function CompatibilityPage() {
  const { sessionId } = useParams<{ sessionId: string }>();

  const [session, setSession] = useState<ChatSession | null>(null);
  const [persona, setPersona] = useState<UserPersona | null>(null);
  const [report, setReport] = useState<ReportType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const sessionRes = await fetch(`/api/sessions/${sessionId}`);
        if (!sessionRes.ok) throw new Error('Not found');
        const { session } = await sessionRes.json();
        setSession(session);

        if (!session.compatibilitySummary) throw new Error('No report available');
        setReport(session.compatibilitySummary);

        const personaRes = await fetch(`/api/personas/${session.personaId}`);
        if (!personaRes.ok) throw new Error('Persona not found');
        const { persona } = await personaRes.json();
        setPersona(persona);
      } catch {
        setError('Could not load compatibility report.');
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, [sessionId]);

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center py-20 text-gray-400">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    );
  }

  if (error || !session || !persona || !report) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <p className="text-gray-500">{error || 'No compatibility report found.'}</p>
        <Link href="/personas" className="mt-4 inline-block text-sm text-rose-500 hover:underline">
          Back to profiles
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <Link
        href={`/chat/${sessionId}`}
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to conversation
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Compatibility Report</h1>
        <p className="mt-1 text-sm text-gray-500">
          Based on your simulated conversation with {persona.name}&apos;s profile context.
        </p>
      </div>

      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
        <CompatibilityReport report={report} personaName={persona.name} />
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          href={`/chat/${sessionId}`}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          <MessageCircle className="h-4 w-4" />
          Continue conversation
        </Link>
        <Link
          href="/personas"
          className="inline-flex items-center justify-center rounded-lg bg-rose-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-rose-600"
        >
          Explore other profiles
        </Link>
      </div>
    </div>
  );
}
