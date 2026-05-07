import { UserPersona } from './types';

export const seedPersonas: UserPersona[] = [
  {
    id: 'seed-maya',
    name: 'Maya',
    age: 21,
    shortBio:
      'Design student by day, indie music enthusiast by night. Obsessed with typography, startup culture, and finding the perfect oat milk latte.',
    interests: ['UI/UX design', 'indie music', 'startups', 'typography', 'coffee'],
    values: ['creativity', 'ambition', 'authenticity', 'independence'],
    communicationStyle:
      'Witty and quick — loves banter and uses humor to warm up to people. Texts in bursts. Not a great phone call person.',
    humorStyle: 'Dry wit and deadpan. Will send memes instead of expressing emotions directly.',
    sampleMessages: [
      "ok but why do people still use Comic Sans unironically",
      "just saw a VC pitch a 'uber for dog walks' app. we're in a simulation",
      "yeah I said what I said. oat milk > everything",
    ],
    datingIntent: 'Something real, but no pressure. Open to seeing where things go.',
    dealbreakers: ["close-mindedness", "no sense of humor", "can't hold a real conversation"],
    createdAt: new Date('2024-01-15').toISOString(),
  },
  {
    id: 'seed-alex',
    name: 'Alex',
    age: 22,
    shortBio:
      'Psychology grad student who spends weekends at the climbing gym and weeknights cooking elaborate meals. Reads nonfiction obsessively.',
    interests: ['rock climbing', 'cooking', 'psychology', 'nonfiction books', 'hiking'],
    values: ['depth', 'honesty', 'growth', 'presence', 'intentionality'],
    communicationStyle:
      'Thoughtful and direct. Asks a lot of questions because he is genuinely curious. Not a small talk person.',
    humorStyle:
      'Observational and slightly nerdy. Will explain why something is funny and inadvertently ruin the joke.',
    sampleMessages: [
      "finished Kahneman's book. my whole personality is now 'fast vs slow thinking'",
      "attempted thai green curry tonight. fully sent it",
      "what's something you believe that most people around you don't?",
    ],
    datingIntent: 'Looking for something serious. Not interested in casual.',
    dealbreakers: ['dishonesty', 'lack of curiosity', 'surface-level conversations only'],
    createdAt: new Date('2024-01-16').toISOString(),
  },
];
