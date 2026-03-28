# Specification

## Summary
**Goal:** Build a futuristic "Jarvis" AI chat and voice assistant app with a self-contained keyword-based response engine, voice input/output, and a dark sci-fi UI, installable as a PWA.

**Planned changes:**
- Backend: Motoko canister with a keyword/pattern-matching response engine covering greetings, farewells, jokes, trivia, tech, science, history, entertainment, and casual chat; exposes a query function and stores conversation history per session
- Frontend: Chat interface with scrollable message thread (user and Jarvis bubbles), timestamps, text input with Send button and Enter key support
- Frontend: Voice input via Web Speech API (microphone button with active indicator) and voice output via SpeechSynthesis API (speaker mute/unmute toggle)
- Frontend: Futuristic dark-theme UI (near-black/dark navy background, neon cyan accents, monospace/tech typography, styled "JARVIS" header, distinct message bubbles)
- Frontend: Mobile-responsive layout with touch-friendly targets, and a `manifest.json` (name: "Jarvis", display: standalone, dark theme colors) for PWA home screen installation

**User-visible outcome:** Users can chat with Jarvis by typing or speaking, receive text and spoken responses on a sleek sci-fi interface, and install the app to their phone's home screen as a standalone PWA.
