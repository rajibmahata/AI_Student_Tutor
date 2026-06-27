import asyncio
from typing import AsyncGenerator
from ..models.schemas import ConversationContext


class SpeechService:
    """Azure Speech STT/TTS integration for voice-based tutoring."""

    def __init__(self, speech_key: str, speech_region: str):
        self.key = speech_key
        self.region = speech_region

    async def speech_to_text(self, audio_stream: bytes, language: str = "en-IN") -> str:
        """Convert audio stream to text using Azure Speech STT."""
        # In production: speech_recognizer = speechsdk.SpeechRecognizer(...)
        # result = await speech_recognizer.recognize_once_async()
        # return result.text
        await asyncio.sleep(0.3)
        return "Sample transcribed text from student"

    async def text_to_speech_stream(
        self, text: str, language: str = "en-IN", voice: str = "en-IN-NeerjaNeural", style: str = "cheerful"
    ) -> AsyncGenerator[bytes, None]:
        """Convert text to speech with streaming output."""
        # In production: synthesizer = speechsdk.SpeechSynthesizer(...)
        # ssml = f'<speak><voice name="{voice}"><mstts:express-as style="{style}">{text}</mstts:express-as></voice></speak>'
        # result = await synthesizer.speak_ssml_async(ssml)
        # return result.audio_data
        yield b"audio_chunk_1"
        await asyncio.sleep(0.1)
        yield b"audio_chunk_2"

    async def detect_speech_activity(self, audio_stream: bytes) -> bool:
        """Voice activity detection — returns True if speech detected."""
        return True


class VoiceInterface:
    """Manages the full voice interaction loop: STT → Tutor → TTS."""

    def __init__(self, speech_service: SpeechService, tutor_agent):
        self.speech = speech_service
        self.tutor = tutor_agent

    async def handle_voice_interaction(
        self, context: ConversationContext, audio_stream: bytes
    ) -> AsyncGenerator[dict, None]:
        """Full voice interaction cycle."""
        # Step 1: STT — convert speech to text
        yield {"type": "status", "state": "listening"}
        student_text = await self.speech.speech_to_text(audio_stream, context.language)

        # Step 2: Tutor agent processes query
        yield {"type": "status", "state": "processing", "transcript": student_text}
        response = await self.tutor.process_query(context, student_text)

        # Step 3: TTS — stream audio back
        yield {"type": "status", "state": "speaking", "text": response.text}
        speech_config = response.speech_synthesis_config or {}
        async for audio_chunk in self.speech.text_to_speech_stream(
            response.text,
            language=context.language,
            voice=speech_config.get("voice", "en-IN-NeerjaNeural"),
            style=speech_config.get("style", "cheerful")
        ):
            yield {"type": "audio", "data": audio_chunk}

        yield {"type": "done", "response": response}
