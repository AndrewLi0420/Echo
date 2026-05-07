'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserPersona } from '@/lib/types';
import { PersonaCard } from '@/components/PersonaCard';
import Link from 'next/link';
import { Plus, Loader2 } from 'lucide-react';

export default function PersonasPage() {
  const router = useRouter();
  const [personas, setPersonas] = useState<UserPersona[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/personas')
      .then((r) => r.json())
      .then((data) => setPersonas(data.personas))
      .catch(() => setError('Failed to load profiles.'))
      .finally(() => setIsLoading(false));
  }, []);

  async function startChat(personaId: string) {
    const res = await fetch('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ personaId }),
    });
    if (!res.ok) return;
    const { session } = await res.json();
    router.push(`/chat/${session.id}`);
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Simulated profiles</h1>
          <p className="mt-1 text-sm text-gray-500">
            Each profile is a compatibility simulation based on dating profile context.
          </p>
        </div>
        <Link
          href="/personas/create"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-rose-500 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-rose-600"
        >
          <Plus className="h-4 w-4" />
          Create persona
        </Link>
      </div>

      {/* States */}
      {isLoading && (
        <div className="flex items-center justify-center py-20 text-gray-400">
          <Loader2 className="h-5 w-5 animate-spin" />
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-100 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {!isLoading && !error && personas.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
          <p className="text-gray-500">No profiles yet.</p>
          <Link
            href="/personas/create"
            className="inline-flex items-center rounded-lg bg-rose-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-rose-600"
          >
            Create the first one
          </Link>
        </div>
      )}

      {!isLoading && personas.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {personas.map((persona) => (
            <PersonaCard key={persona.id} persona={persona} onStartChat={startChat} />
          ))}
        </div>
      )}
    </div>
  );
}
