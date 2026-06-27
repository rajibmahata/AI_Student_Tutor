from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from openai import AsyncAzureOpenAI
from .agent.tutor_agent import TutorAgent
from .agent.voice_interface import SpeechService, VoiceInterface
from .models.schemas import ConversationContext
from uuid import UUID, uuid4
import json
import os

app = FastAPI(title="AI Voice Tutor", version="1.0.0")

openai_client = AsyncAzureOpenAI(
    api_key=os.getenv("AZURE_OPENAI_KEY", ""),
    azure_endpoint=os.getenv("AZURE_OPENAI_ENDPOINT", ""),
    api_version="2024-02-15-preview"
)

tutor_agent = TutorAgent(client=openai_client)
speech_service = SpeechService(
    speech_key=os.getenv("AZURE_SPEECH_KEY", ""),
    speech_region=os.getenv("AZURE_SPEECH_REGION", "centralindia")
)
voice_interface = VoiceInterface(speech_service, tutor_agent)

active_sessions: dict = {}


@app.get("/health")
async def health():
    return {"service": "voice-tutor", "status": "healthy"}


@app.websocket("/ws/tutor")
async def tutor_websocket(websocket: WebSocket):
    await websocket.accept()
    session_id = str(uuid4())

    try:
        while True:
            data = await websocket.receive_json()

            if data.get("type") == "start_session":
                context = ConversationContext(
                    session_id=uuid4(),
                    student_id=UUID(data["student_id"]),
                    student_name=data.get("student_name", "Student"),
                    subject=data["subject"],
                    chapter=data["chapter"],
                    grade=data["grade"],
                    language=data.get("language", "English"),
                    current_topic=data.get("chapter", "")
                )
                active_sessions[session_id] = context
                await websocket.send_json({
                    "type": "session_started",
                    "session_id": session_id,
                    "message": f"Hi {context.student_name}! I'm your AI tutor. Let's learn {context.subject} together!"
                })

            elif data.get("type") == "voice_query":
                context = active_sessions.get(data["session_id"])
                if not context:
                    await websocket.send_json({"type": "error", "message": "Session not found"})
                    continue

                audio_data = data.get("audio", b"")
                async for event in voice_interface.handle_voice_interaction(context, audio_data):
                    await websocket.send_json(event)

            elif data.get("type") == "text_query":
                context = active_sessions.get(data["session_id"])
                if not context:
                    await websocket.send_json({"type": "error", "message": "Session not found"})
                    continue

                response = await tutor_agent.process_query(context, data["text"])
                await websocket.send_json({
                    "type": "tutor_response",
                    "text": response.text,
                    "tone": response.tone,
                    "follow_up": response.follow_up_question,
                    "key_concept": response.key_concept
                })

            elif data.get("type") == "end_session":
                context = active_sessions.pop(data["session_id"], None)
                if context:
                    await websocket.send_json({
                        "type": "session_ended",
                        "stats": {
                            "correct": context.correct_answers,
                            "incorrect": context.incorrect_answers,
                            "total_turns": len(context.turns)
                        }
                    })

    except WebSocketDisconnect:
        pass


@app.post("/sessions")
async def create_session(context: ConversationContext):
    """Create a new tutoring session."""
    session_id = str(context.session_id or uuid4())
    active_sessions[session_id] = context
    return {
        "session_id": session_id,
        "student": context.student_name,
        "subject": context.subject,
        "chapter": context.chapter
    }
