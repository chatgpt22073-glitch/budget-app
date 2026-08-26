import { useEffect, useRef } from 'react';
import { Bot, Sparkles } from 'lucide-react';
import { ChatMessage as ChatMessageType } from '../../types';
import ChatMessage from './ChatMessage';

interface ChatWindowProps {
  messages: ChatMessageType[];
  isLoading: boolean;
  onSuggest: (text: string) => void;
}

const SUGGESTIONS = [
  'Как сократить расходы?',
  'Проанализируй мои траты',
  'Советы по накоплениям',
  'Куда уходят деньги?',
];

export default function ChatWindow({ messages, isLoading, onSuggest }: ChatWindowProps) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center mb-4">
          <Bot size={32} className="text-[var(--text-primary)]" />
        </div>
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1">AI Финансовый ассистент</h3>
        <p className="text-sm text-gray-400 text-center max-w-xs mb-6">
          Задайте вопрос о ваших финансах, и я помогу проанализировать траты и дам рекомендации
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => onSuggest(s)}
              className="px-3 py-2 rounded-xl bg-dark-700 border border-dark-600 text-sm text-gray-300 hover:text-white hover:border-violet-500/30 hover:bg-violet-500/5 transition-all"
            >
              <Sparkles size={12} className="inline mr-1.5 text-violet-400" />
              {s}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
      {messages.map((msg) => (
        <ChatMessage key={msg.id} message={msg} />
      ))}
      {isLoading && (
        <div className="flex gap-3 animate-fade-in">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center flex-shrink-0">
            <Bot size={14} className="text-[var(--text-primary)]" />
          </div>
          <div className="bg-dark-700 border border-dark-600 rounded-2xl rounded-bl-md px-4 py-3">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce-dot" style={{ animationDelay: '0s' }} />
              <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce-dot" style={{ animationDelay: '0.2s' }} />
              <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce-dot" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        </div>
      )}
      <div ref={endRef} />
    </div>
  );
}
