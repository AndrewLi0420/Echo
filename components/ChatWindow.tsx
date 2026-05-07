'use client';

import { useEffect, useRef, useState } from 'react';
import { ChatMessage, UserPersona } from '@/lib/types';
import { MessageBubble } from './MessageBubble';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send, Loader2 } from 'lucide-react';

interface ChatWindowProps {
  sessionId: string;
  persona: UserPersona;
  initialMessages: ChatMessage[];
  onAnalyze: () => void;
  isAnalyzing: boolean;
}

const MIN_MESSAGES_FOR_ANALYSIS = 6; // 3 exchanges (user + assistant pairs)

export function ChatWindow({
  sessionId,
  persona,
  initialMessages,
  onAnalyze,
  isAnalyzing,
}: ChatWindowProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const canAnalyze = messages.length >= MIN_MESSAGES_FOR_ANALYSIS && !isAnalyzing;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function sendMessage() {
    const content = input.trim();
    if (!content || isSending) return;

    setInput('');
    setIsSending(true);

    const optimisticMsg: ChatMessage = {
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, optimisticMsg]);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, content }),
      });

      if (!res.ok) throw new Error('Chat request failed');

      const { message } = await res.json();
      setMessages((prev) => [...prev, message]);
    } catch {
      // Remove optimistic message on failure
      setMessages((prev) => prev.filter((m) => m !== optimisticMsg));
      setInput(content);
    } finally {
      setIsSending(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center text-center text-sm text-gray-400 py-12 gap-2">
            <p className="font-medium">Start the conversation</p>
            <p>Say hello and see how the chemistry feels.</p>
          </div>
        )}
        {messages.map((msg, i) => (
          <MessageBubble key={i} message={msg} personaName={persona.name} />
        ))}
        {isSending && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-sm bg-white border border-gray-100 px-4 py-3 shadow-sm">
              <div className="flex gap-1 items-center">
                <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:0ms]" />
                <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="border-t border-gray-100 bg-white p-4 space-y-3">
        {/* Progress hint */}
        {messages.length < MIN_MESSAGES_FOR_ANALYSIS && (
          <p className="text-xs text-gray-400 text-center">
            {Math.ceil((MIN_MESSAGES_FOR_ANALYSIS - messages.length) / 2)} more exchange
            {Math.ceil((MIN_MESSAGES_FOR_ANALYSIS - messages.length) / 2) !== 1 ? 's' : ''} until compatibility analysis is available
          </p>
        )}

        <div className="flex gap-2 items-end">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Message ${persona.name}...`}
            className="min-h-[44px] max-h-32 resize-none border-gray-200 focus-visible:ring-rose-400"
            rows={1}
          />
          <Button
            onClick={sendMessage}
            disabled={!input.trim() || isSending}
            size="icon"
            className="shrink-0 bg-rose-500 hover:bg-rose-600 text-white h-11 w-11"
          >
            {isSending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </div>

        <Button
          onClick={onAnalyze}
          disabled={!canAnalyze}
          variant="outline"
          className={`w-full transition-colors ${
            canAnalyze
              ? 'border-rose-200 text-rose-600 hover:bg-rose-50'
              : 'border-gray-100 text-gray-400'
          }`}
        >
          {isAnalyzing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isAnalyzing ? 'Analyzing compatibility…' : 'Analyze Compatibility'}
        </Button>
      </div>
    </div>
  );
}
