'use client';

import { UserPersona } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';


interface PersonaCardProps {
  persona: UserPersona;
  onStartChat?: (personaId: string) => void;
  compact?: boolean;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

// Deterministic color from name for the avatar
const AVATAR_COLORS = [
  'bg-rose-100 text-rose-600',
  'bg-violet-100 text-violet-600',
  'bg-amber-100 text-amber-600',
  'bg-teal-100 text-teal-600',
  'bg-sky-100 text-sky-600',
];

function avatarColor(name: string): string {
  const idx = name.charCodeAt(0) % AVATAR_COLORS.length;
  return AVATAR_COLORS[idx];
}

export function PersonaCard({ persona, onStartChat, compact = false }: PersonaCardProps) {
  const initials = getInitials(persona.name);
  const color = avatarColor(persona.name);

  if (compact) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${color}`}
          >
            {initials}
          </div>
          <div>
            <p className="font-semibold text-gray-900">{persona.name}</p>
            <p className="text-sm text-gray-500">{persona.age} years old</p>
          </div>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed">{persona.shortBio}</p>
        <div>
          <p className="mb-1.5 text-xs font-medium uppercase tracking-wide text-gray-400">Interests</p>
          <div className="flex flex-wrap gap-1.5">
            {persona.interests.slice(0, 4).map((i) => (
              <Badge key={i} variant="secondary" className="text-xs">
                {i}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-400">Style</p>
          <p className="text-xs text-gray-600">{persona.communicationStyle}</p>
        </div>
        <div className="rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
          This is a compatibility simulation based on profile context — not a real person.
        </div>
      </div>
    );
  }

  return (
    <Card className="group flex flex-col overflow-hidden border border-gray-100 shadow-sm transition-shadow hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start gap-4">
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-bold ${color}`}
          >
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-gray-900 text-lg leading-tight">
              {persona.name}, {persona.age}
            </h3>
            <p className="mt-1 text-sm text-gray-500 line-clamp-2">{persona.shortBio}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-3 pb-3">
        <div>
          <p className="mb-1.5 text-xs font-medium uppercase tracking-wide text-gray-400">Interests</p>
          <div className="flex flex-wrap gap-1.5">
            {persona.interests.map((interest) => (
              <Badge key={interest} variant="secondary" className="text-xs">
                {interest}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-400">Values</p>
          <p className="text-sm text-gray-600">{persona.values.join(' · ')}</p>
        </div>
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-400">Looking for</p>
          <p className="text-sm text-gray-600">{persona.datingIntent}</p>
        </div>
      </CardContent>
      {onStartChat && (
        <CardFooter className="pt-0">
          <Button
            className="w-full bg-rose-500 text-white hover:bg-rose-600"
            onClick={() => onStartChat(persona.id)}
          >
            Start Compatibility Preview
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
