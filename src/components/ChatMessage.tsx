import { User, Bot } from 'lucide-react';

interface ChatMessageProps {
  message: string;
  isUser: boolean;
  timestamp: Date;
}

export function ChatMessage({ message, isUser, timestamp }: ChatMessageProps) {
  return (
    <div className={`flex gap-2 sm:gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/15 transition-all duration-300">
          <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-white/80" />
        </div>
      )}
      <div className={`flex flex-col max-w-xs sm:max-w-md lg:max-w-lg ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`px-4 sm:px-5 py-3 rounded-2xl text-sm sm:text-[15px] leading-relaxed whitespace-pre-wrap backdrop-blur-sm transition-all duration-300 ${
            isUser
              ? 'bg-white/10 border border-white/20 text-white rounded-br-sm hover:bg-white/15'
              : 'bg-white/5 border border-white/10 text-gray-100 rounded-bl-sm hover:bg-white/10'
          }`}
        >
          {message}
        </div>
        <span className="text-xs text-gray-500 mt-1.5 px-1">
          {timestamp.toLocaleTimeString('az-AZ', { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/15 transition-all duration-300">
          <User className="w-4 h-4 sm:w-5 sm:h-5 text-white/80" />
        </div>
      )}
    </div>
  );
}
