'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';

function parseList(val: string): string[] {
  return val
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function PersonaForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    age: '',
    shortBio: '',
    interests: '',
    values: '',
    communicationStyle: '',
    humorStyle: '',
    datingIntent: '',
    dealbreakers: '',
    sampleMessage1: '',
    sampleMessage2: '',
    sampleMessage3: '',
  });

  function set(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!form.name || !form.age || !form.shortBio) {
      setError('Name, age, and bio are required.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/personas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          age: Number(form.age),
          shortBio: form.shortBio,
          interests: parseList(form.interests),
          values: parseList(form.values),
          communicationStyle: form.communicationStyle,
          humorStyle: form.humorStyle,
          datingIntent: form.datingIntent,
          dealbreakers: parseList(form.dealbreakers),
          sampleMessages: [form.sampleMessage1, form.sampleMessage2, form.sampleMessage3].filter(
            Boolean
          ),
        }),
      });

      if (!res.ok) throw new Error('Failed to create persona');
      router.push('/personas');
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic info */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Name</Label>
          <Input id="name" value={form.name} onChange={set('name')} placeholder="Jordan" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="age">Age</Label>
          <Input
            id="age"
            type="number"
            min={18}
            max={99}
            value={form.age}
            onChange={set('age')}
            placeholder="24"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="shortBio">Short bio</Label>
        <Textarea
          id="shortBio"
          value={form.shortBio}
          onChange={set('shortBio')}
          placeholder="2-3 sentences about who this person is..."
          rows={3}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="interests">Interests</Label>
          <Input
            id="interests"
            value={form.interests}
            onChange={set('interests')}
            placeholder="hiking, jazz, cooking, sci-fi (comma separated)"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="values">Values</Label>
          <Input
            id="values"
            value={form.values}
            onChange={set('values')}
            placeholder="honesty, growth, creativity"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="communicationStyle">Communication style</Label>
        <Textarea
          id="communicationStyle"
          value={form.communicationStyle}
          onChange={set('communicationStyle')}
          placeholder="e.g. Direct and warm. Asks lots of questions. Not great at small talk but thrives in deep conversations."
          rows={2}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="humorStyle">Humor style</Label>
        <Input
          id="humorStyle"
          value={form.humorStyle}
          onChange={set('humorStyle')}
          placeholder="e.g. Dry wit, self-deprecating, meme-fluent"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="datingIntent">Dating intention</Label>
          <Input
            id="datingIntent"
            value={form.datingIntent}
            onChange={set('datingIntent')}
            placeholder="e.g. Looking for something serious"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="dealbreakers">Dealbreakers</Label>
          <Input
            id="dealbreakers"
            value={form.dealbreakers}
            onChange={set('dealbreakers')}
            placeholder="dishonesty, no curiosity (comma separated)"
          />
        </div>
      </div>

      {/* Sample messages */}
      <div className="space-y-3">
        <Label>Sample texts this person might send</Label>
        <p className="text-xs text-gray-500">
          These ground the AI simulation in their natural voice.
        </p>
        <Input
          value={form.sampleMessage1}
          onChange={set('sampleMessage1')}
          placeholder="Sample text 1"
        />
        <Input
          value={form.sampleMessage2}
          onChange={set('sampleMessage2')}
          placeholder="Sample text 2"
        />
        <Input
          value={form.sampleMessage3}
          onChange={set('sampleMessage3')}
          placeholder="Sample text 3"
        />
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-rose-500 hover:bg-rose-600 text-white"
      >
        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {isSubmitting ? 'Creating profile…' : 'Create Simulated Profile'}
      </Button>
    </form>
  );
}
