import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import Header from '../components/Header';
import MessageBubble from '../components/MessageBubble';
import ChatInput from '../components/ChatInput';
import { useSendMessage } from '../hooks/useQueries';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { Bot } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'jarvis';
  content: string;
  timestamp: Date;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'jarvis',
  content:
    "Hello! I'm JARVIS — your AI assistant. I'm ready to help you with general knowledge, science, history, tech, and casual conversation. What would you like to talk about?",
  timestamp: new Date(),
};

export default function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sendMessage = useSendMessage();
  const { speak, isMuted } = useSpeechSynthesis();

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, 50);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSend = useCallback(
    async (text: string) => {
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        sender: 'user',
        content: text,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMsg]);

      try {
        const response = await sendMessage.mutateAsync(text);
        const jarvisMsg: ChatMessage = {
          id: `jarvis-${Date.now()}`,
          sender: 'jarvis',
          content: response,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, jarvisMsg]);

        // Speak the response if voice is enabled and not muted
        if (voiceEnabled && !isMuted) {
          speak(response);
        }
      } catch {
        const errorMsg: ChatMessage = {
          id: `error-${Date.now()}`,
          sender: 'jarvis',
          content:
            "I'm having trouble connecting right now. Please try again in a moment.",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMsg]);
      }
    },
    [sendMessage, speak, voiceEnabled, isMuted]
  );

  const handleVoiceResponse = useCallback(
    (text: string) => {
      if (!isMuted) {
        speak(text);
      }
    },
    [speak, isMuted]
  );

  return (
    <div className="jarvis-app">
      {/* Background */}
      <div className="jarvis-bg" />

      {/* Header */}
      <Header />

      {/* Chat Area */}
      <main className="jarvis-main">
        <ScrollArea className="jarvis-scroll-area" ref={scrollRef as React.RefObject<HTMLDivElement>}>
          <div className="jarvis-messages">
            {messages.length === 0 && (
              <div className="jarvis-empty-state">
                <Bot size={48} className="text-neon-cyan/30 mb-4" />
                <p className="text-muted-foreground font-mono text-sm">
                  JARVIS is ready. Start a conversation.
                </p>
              </div>
            )}
            {messages.map((msg) => (
              <MessageBubble
                key={msg.id}
                sender={msg.sender}
                content={msg.content}
                timestamp={msg.timestamp}
              />
            ))}
            {sendMessage.isPending && (
              <div className="flex gap-3 mb-4">
                <div className="w-9 h-9 rounded-full flex items-center justify-center border bg-jarvis-surface border-neon-cyan/40 shadow-[0_0_12px_rgba(0,255,255,0.2)]">
                  <Bot size={16} className="text-neon-cyan" />
                </div>
                <div className="jarvis-bubble px-4 py-3 rounded-2xl">
                  <div className="jarvis-typing-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </main>

      {/* Input */}
      <ChatInput
        onSend={handleSend}
        isLoading={sendMessage.isPending}
        onVoiceResponse={handleVoiceResponse}
        voiceEnabled={voiceEnabled}
      />

      {/* Footer */}
      <footer className="jarvis-footer">
        <span>
          Built with{' '}
          <span className="text-neon-cyan">♥</span>{' '}
          using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'jarvis-app'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neon-cyan hover:underline"
          >
            caffeine.ai
          </a>
        </span>
        <span>© {new Date().getFullYear()} JARVIS</span>
      </footer>
    </div>
  );
}
