import { ChatHeader } from './components/ChatHeader';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { useChat } from './hooks/useChat';

function App() {
  const { messages, isLoading, sendMessage, messagesEndRef } = useChat();

  return (
    <div className="h-screen flex flex-col bg-black text-white">
      <ChatHeader />

      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-8 bg-gradient-to-b from-black via-slate-900 to-black">
        <div className="max-w-3xl mx-auto space-y-4">
          {messages.length === 0 && !isLoading && (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="mb-8">
                <div className="w-20 h-20 mx-auto mb-6 opacity-10 transform -rotate-12 hover:rotate-0 transition-transform duration-500">
                  <img src="/logo.png" alt="Kamera.az" className="w-full h-full object-contain" />
                </div>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-3 gradient-text">Xoş gəldiniz</h2>
              <p className="text-gray-400 text-lg max-w-md">Kamera.az AI Məsləhətçi ilə söhbət başlayın. Ən yaxşı kamera modelləri haqqında məlumat alın.</p>
            </div>
          )}

          {messages.map((message) => (
            <div key={message.id} className={message.isUser ? 'chat-message-user' : 'chat-message-bot'}>
              <ChatMessage
                message={message.text}
                isUser={message.isUser}
                timestamp={message.timestamp}
              />
            </div>
          ))}

          {isLoading && (
            <div className="chat-message-bot flex gap-3 mb-4">
              <div className="flex-shrink-0 w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              </div>
              <div className="flex items-center px-5 py-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <ChatInput onSend={sendMessage} isLoading={isLoading} />
    </div>
  );
}

export default App;
