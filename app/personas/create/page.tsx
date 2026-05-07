import { PersonaForm } from '@/components/PersonaForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function CreatePersonaPage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-10">
      <Link
        href="/personas"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to profiles
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Create a simulated profile</h1>
        <p className="mt-2 text-sm text-gray-500">
          Fill in the details and the AI will use them to simulate a conversational style. The more
          specific, the more accurate the simulation.
        </p>
      </div>

      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
        <PersonaForm />
      </div>
    </div>
  );
}
