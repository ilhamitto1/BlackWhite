import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
}

export function ChatInput({ onSend, isLoading }: ChatInputProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSend(input);
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-t border-white/10 bg-black/95 backdrop-blur-xl p-4 sm:p-6">
      <div className="max-w-3xl mx-auto flex gap-2 sm:gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Mesajınızı yazın..."
          disabled={isLoading}
          className="flex-1 px-4 sm:px-5 py-3 sm:py-3.5 bg-white/5 border border-white/10 rounded-full focus:outline-none focus:border-white/30 focus:bg-white/10 backdrop-blur-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-[15px] text-white placeholder-gray-500 hover:bg-white/[7%]"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center bg-white/10 border border-white/20 text-white rounded-full hover:bg-white/20 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white/10 backdrop-blur-sm flex-shrink-0"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
          ) : (
            <Send className="w-4 h-4 sm:w-5 sm:h-5" />
          )}
        </button>
      </div>
    </form>
  );
}
