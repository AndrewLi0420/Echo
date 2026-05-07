import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

export default function LandingPage() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <Badge variant="secondary" className="mb-6 border border-rose-100 bg-rose-50 text-rose-600">
          Compatibility preview · Not impersonation
        </Badge>

        <h1 className="max-w-2xl text-5xl font-semibold tracking-tight text-gray-900 sm:text-6xl">
          Preview the chemistry{' '}
          <span className="text-rose-500">before the match.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-500">
          Echo lets you experience conversational chemistry before emotional investment. Built from
          personality, humor, values, and communication style.
        </p>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/personas"
            className="inline-flex h-11 items-center justify-center rounded-full bg-rose-500 px-8 text-sm font-medium text-white transition-colors hover:bg-rose-600"
          >
            Start a Conversation
          </Link>
          <Link
            href="/personas/create"
            className="inline-flex h-11 items-center justify-center rounded-full border border-gray-200 bg-white px-8 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            Create a Persona
          </Link>
        </div>

        <p className="mt-6 text-xs text-gray-400">
          No account required · Powered by profile context · Not a real person
        </p>
      </section>

      {/* How it works */}
      <section className="border-t border-gray-100 bg-white px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center text-2xl font-semibold text-gray-800">How it works</h2>
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Browse simulated profiles',
                body: 'Explore profiles built from personality traits, communication style, humor, and values.',
              },
              {
                step: '02',
                title: 'Chat to preview chemistry',
                body: "Have a real conversation with an AI simulation grounded in the person's profile context.",
              },
              {
                step: '03',
                title: 'See your compatibility',
                body: 'Get a structured report on communication match, humor alignment, and depth potential.',
              },
            ].map((item) => (
              <div key={item.step} className="flex flex-col gap-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-rose-400">
                  {item.step}
                </span>
                <h3 className="text-lg font-medium text-gray-800">{item.title}</h3>
                <p className="text-sm leading-relaxed text-gray-500">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-amber-50 px-4 py-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm text-amber-800">
            <strong>Transparency first.</strong> Echo simulations are approximations based on dating
            profile context — not digital replicas of real people. Every conversation is clearly
            framed as a compatibility preview.
          </p>
        </div>
      </section>
    </div>
  );
}
