'use client';

import { ChatMessage } from '@/lib/types';

interface MessageBubbleProps {
  message: ChatMessage;
  personaName: string;
}

export function MessageBubble({ message, personaName }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  const time = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[75%] flex-col gap-1 ${isUser ? 'items-end' : 'items-start'}`}>
        {!isUser && (
          <span className="ml-1 text-xs font-medium text-gray-400">{personaName}</span>
        )}
        <div
          className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
            isUser
              ? 'rounded-br-sm bg-rose-500 text-white'
              : 'rounded-bl-sm bg-white text-gray-800 shadow-sm border border-gray-100'
          }`}
        >
          {message.content}
        </div>
        <span className="mx-1 text-[10px] text-gray-400">{time}</span>
      </div>
    </div>
  );
}
