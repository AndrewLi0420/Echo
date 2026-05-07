export interface UserPersona {
  id: string;
  name: string;
  age: number;
  shortBio: string;
  interests: string[];
  values: string[];
  communicationStyle: string;
  humorStyle: string;
  sampleMessages: string[];
  datingIntent: string;
  dealbreakers: string[];
  createdAt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  personaId: string;
  messages: ChatMessage[];
  compatibilitySummary?: CompatibilityReport;
  createdAt: string;
}

export interface CompatibilityReport {
  overallScore: number;
  communicationStyleMatch: string;
  humorCompatibility: string;
  depthPotential: string;
  frictionPoints: string[];
  suggestedOpener: string;
}
