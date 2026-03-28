import { formatDistanceToNow } from 'date-fns';
import { Bot, User } from 'lucide-react';

interface MessageBubbleProps {
  sender: 'user' | 'jarvis';
  content: string;
  timestamp: Date;
}

export default function MessageBubble({ sender, content, timestamp }: MessageBubbleProps) {
  const isJarvis = sender === 'jarvis';

  return (
    <div className={`flex gap-3 mb-4 ${isJarvis ? 'flex-row' : 'flex-row-reverse'}`}>
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center border ${
          isJarvis
            ? 'bg-jarvis-surface border-neon-cyan/40 shadow-[0_0_12px_rgba(0,255,255,0.2)]'
            : 'bg-user-bubble border-neon-green/40 shadow-[0_0_12px_rgba(0,255,128,0.15)]'
        }`}
      >
        {isJarvis ? (
          <Bot size={16} className="text-neon-cyan" />
        ) : (
          <User size={16} className="text-neon-green" />
        )}
      </div>

      {/* Bubble */}
      <div className={`flex flex-col max-w-[75%] ${isJarvis ? 'items-start' : 'items-end'}`}>
        <span className={`text-[10px] font-mono tracking-widest mb-1 ${isJarvis ? 'text-neon-cyan' : 'text-neon-green'}`}>
          {isJarvis ? 'JARVIS' : 'YOU'}
        </span>
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed font-mono ${
            isJarvis
              ? 'jarvis-bubble'
              : 'user-bubble'
          }`}
        >
          {content}
        </div>
        <span className="text-[10px] text-muted-foreground/50 mt-1 font-mono">
          {formatDistanceToNow(timestamp, { addSuffix: true })}
        </span>
      </div>
    </div>
  );
}
