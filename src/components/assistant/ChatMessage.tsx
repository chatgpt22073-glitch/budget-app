import { ChatMessage as ChatMessageType } from '../../types';
import { Bot, User } from 'lucide-react';

interface ChatMessageProps {
  message: ChatMessageType;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const time = new Date(message.timestamp).toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div
      className={`flex gap-3 animate-slide-up ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          isUser
            ? 'bg-gradient-to-br from-emerald-500 to-teal-500'
            : 'bg-gradient-to-br from-violet-500 to-purple-500'
        }`}
      >
        {isUser ? <User size={14} className="text-[var(--text-primary)]" /> : <Bot size={14} className="text-[var(--text-primary)]" />}
      </div>

      <div className={`max-w-[80%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
            isUser
              ? 'bg-emerald-500/10 border border-emerald-500/20 rounded-2xl rounded-br-md text-white'
              : 'bg-dark-700 border border-dark-600 rounded-2xl rounded-bl-md text-gray-200'
          }`}
        >
          {message.content}
        </div>
        <p className={`text-[10px] text-gray-600 mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
          {time}
        </p>
      </div>
    </div>
  );
}
