import { KeyboardEvent, useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import VoiceControls from './VoiceControls';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  onVoiceResponse?: (text: string) => void;
  voiceEnabled?: boolean;
}

export default function ChatInput({ onSend, isLoading, onVoiceResponse, voiceEnabled }: ChatInputProps) {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    onSend(trimmed);
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTranscript = (text: string) => {
    setInput(text);
    textareaRef.current?.focus();
  };

  const handleInput = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  };

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  return (
    <div className="jarvis-input-bar">
      <div className="jarvis-input-container">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          placeholder="Ask Jarvis anything..."
          rows={1}
          disabled={isLoading}
          className="jarvis-textarea"
        />
        <div className="flex items-center gap-2 flex-shrink-0">
          <VoiceControls
            onTranscript={handleTranscript}
            onVoiceResponse={onVoiceResponse}
            voiceEnabled={voiceEnabled}
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            size="icon"
            className="jarvis-send-btn"
            aria-label="Send message"
          >
            {isLoading ? (
              <span className="jarvis-spinner" />
            ) : (
              <Send size={18} />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
