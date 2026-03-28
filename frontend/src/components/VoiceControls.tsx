import { Mic, MicOff, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useEffect } from 'react';

interface VoiceControlsProps {
  onTranscript: (text: string) => void;
  onVoiceResponse?: (text: string) => void;
  voiceEnabled?: boolean;
}

export default function VoiceControls({ onTranscript, onVoiceResponse, voiceEnabled }: VoiceControlsProps) {
  const { isListening, transcript, isSupported: speechSupported, start, stop } = useSpeechRecognition();
  const { isMuted, toggleMute, isSupported: synthSupported, speak, isSpeaking } = useSpeechSynthesis();

  // Pass transcript to parent when it changes
  useEffect(() => {
    if (transcript) {
      onTranscript(transcript);
    }
  }, [transcript, onTranscript]);

  // Expose speak function via callback
  useEffect(() => {
    if (onVoiceResponse && voiceEnabled && !isMuted) {
      // This is handled in the parent via the speak function
    }
  }, [onVoiceResponse, voiceEnabled, isMuted]);

  const handleMicClick = () => {
    if (isListening) {
      stop();
    } else {
      start();
    }
  };

  if (!speechSupported && !synthSupported) return null;

  return (
    <div className="flex items-center gap-1">
      {speechSupported && (
        <Button
          type="button"
          size="icon"
          variant="ghost"
          onClick={handleMicClick}
          className={`jarvis-voice-btn ${isListening ? 'jarvis-voice-btn--active' : ''}`}
          aria-label={isListening ? 'Stop listening' : 'Start voice input'}
          title={isListening ? 'Stop listening' : 'Speak to Jarvis'}
        >
          {isListening ? (
            <MicOff size={18} className="text-neon-cyan" />
          ) : (
            <Mic size={18} className={isListening ? 'text-neon-cyan' : 'text-muted-foreground'} />
          )}
          {isListening && <span className="jarvis-mic-ring" />}
        </Button>
      )}
      {synthSupported && (
        <Button
          type="button"
          size="icon"
          variant="ghost"
          onClick={toggleMute}
          className={`jarvis-voice-btn ${isSpeaking && !isMuted ? 'jarvis-voice-btn--speaking' : ''}`}
          aria-label={isMuted ? 'Unmute voice' : 'Mute voice'}
          title={isMuted ? 'Unmute Jarvis voice' : 'Mute Jarvis voice'}
        >
          {isMuted ? (
            <VolumeX size={18} className="text-muted-foreground" />
          ) : (
            <Volume2 size={18} className={isSpeaking ? 'text-neon-cyan' : 'text-muted-foreground'} />
          )}
        </Button>
      )}
    </div>
  );
}

// Export speak function separately so parent can use it
export { useSpeechSynthesis };
