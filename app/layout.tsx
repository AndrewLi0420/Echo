import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Echo — Preview the chemistry before the match',
  description:
    'Echo lets you experience conversational chemistry before emotional investment.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-gray-50">
        <header className="sticky top-0 z-10 border-b border-gray-100 bg-white/80 backdrop-blur-sm">
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-lg font-semibold text-gray-900">Echo</span>
              <span className="hidden rounded-full bg-rose-100 px-2 py-0.5 text-xs font-medium text-rose-600 sm:inline">
                beta
              </span>
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link href="/personas" className="text-gray-500 hover:text-gray-800 transition-colors">
                Browse profiles
              </Link>
              <Link
                href="/personas/create"
                className="rounded-full bg-rose-500 px-3 py-1.5 text-white transition-colors hover:bg-rose-600"
              >
                Create persona
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex flex-1 flex-col">{children}</main>
        <footer className="border-t border-gray-100 py-6 text-center text-xs text-gray-400">
          Echo simulates conversational chemistry based on profile context — not real people.
        </footer>
      </body>
    </html>
  );
}
