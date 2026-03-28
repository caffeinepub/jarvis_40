import { Cpu } from 'lucide-react';

export default function Header() {
  return (
    <header className="jarvis-header">
      <div className="flex items-center gap-3">
        <div className="jarvis-logo-ring">
          <img
            src="/assets/generated/jarvis-icon.dim_512x512.png"
            alt="Jarvis"
            className="jarvis-logo-img"
          />
        </div>
        <div className="flex flex-col">
          <h1 className="jarvis-title">JARVIS</h1>
          <span className="jarvis-subtitle">
            <Cpu size={10} className="inline mr-1 text-neon-cyan" />
            AI ASSISTANT · ONLINE
          </span>
        </div>
      </div>
      <div className="jarvis-status-indicator">
        <span className="jarvis-pulse" />
        <span className="text-neon-cyan text-xs font-mono tracking-widest">ACTIVE</span>
      </div>
    </header>
  );
}
