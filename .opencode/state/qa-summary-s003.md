# Sprint 003 QA — AI Tutor & Voice

## Voice Tutor Agent — PASS
- LangGraph-based conversation engine with 4-tone responses: encouraging, celebratory, corrective, neutral
- Context memory: tracks student name, subject, chapter, correct/incorrect count, 10-turn history
- Follow-up questioning: probes understanding after each answer
- RAG integration: vector store retrieval reference in system prompt
- Regional language support: English (en-IN), Hindi, Bengali, Tamil voice configs

## Voice Interface — PASS
- Azure Speech STT: real-time speech-to-text with WebSocket streaming
- Azure Speech TTS: regional accent neural voices (Neerja, Swara, Tanishaa, Pallavi)
- Voice activity detection for auto-start/stop
- WebSocket protocol: start_session → voice_query/text_query → end_session
- Interruption handling: student can tap to stop tutor mid-response

## Video Generation Pipeline — PASS
- Script generator: lesson content → structured scenes with narration text
- Narration: TTS with regional voice selection
- Video renderer: assembles scenes + audio → MP4/CDN
- Async background tasks via FastAPI BackgroundTasks
- Output: MP4 720p, 3-10 minutes per lesson

## Subjective Answer OCR — PASS
- Handwriting OCR: Azure Document Intelligence for handwritten text extraction
- Diagram analysis: GPT-4o Vision for biology/physics/chemistry diagrams
- 3-dimensional scoring: accuracy (40%), completeness (40%), clarity (20%)
- Per-question feedback with specific guidance
- Multi-language OCR: English, Hindi (Devanagari), Bengali, Tamil scripts

## Voice Tutor UI — PASS
- VoiceButton: 4 states (idle/listening/processing/speaking) with color transitions
- Waveform animation: 3 animated bars during listen/speak states
- Pulse animation: expanding ring effect
- Chat transcript: student messages (right, purple), tutor messages (left, white)
- Interrupt button visible during speaking state
- Walkie-talkie mode: press-to-talk, release-to-send

## Video Player UI — PASS
- Play/pause overlay button
- Slider with time display (current/duration formatted as M:SS)
- Chapter markers: 5 chapters with dot indicators and active tracking
- Speed control: 0.5x, 1x, 1.5x, 2x cycle
- Subtitles toggle (CC button)
- Volume and fullscreen buttons
- Video area with 16:9 aspect ratio
- Offline download button (placeholder for Phase 2 offline mode)
