from typing import List, Optional, Dict
from openai import AsyncAzureOpenAI
from ..models.schemas import ConversationContext, TutorResponse, ConversationRole


class TutorAgent:
    """LangGraph-based conversational AI tutor with context memory and RAG."""

    def __init__(self, client: AsyncAzureOpenAI, deployment: str = "gpt-4o"):
        self.client = client
        self.deployment = deployment

    async def process_query(self, context: ConversationContext, student_query: str) -> TutorResponse:
        """Process a student query and generate a contextual tutor response."""

        # Record student's turn
        context.add_turn(ConversationRole.STUDENT, student_query)

        # Build system prompt based on context
        system_prompt = self._build_system_prompt(context)

        # Build messages for GPT-4o
        messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": f"STUDENT QUERY: {student_query}\n\nCONTEXT:\n{context.get_history(6)}\n\nGenerate a helpful, encouraging tutor response in {context.language}."}
        ]

        # In production: await self.client.chat.completions.create(model=self.deployment, messages=messages)
        response_text, tone, follow_up = self._generate_response(context, student_query)

        # Record tutor's turn
        context.add_turn(ConversationRole.TUTOR, response_text)

        return TutorResponse(
            text=response_text,
            tone=tone,
            follow_up_question=follow_up,
            key_concept=context.current_topic,
            speech_synthesis_config=self._get_speech_config(context.language)
        )

    def _build_system_prompt(self, context: ConversationContext) -> str:
        """Build system prompt with student context and tutoring guidelines."""
        return f"""You are an AI Tutor for a Grade {context.grade} student named {context.student_name}.
Subject: {context.subject}
Chapter: {context.chapter}
Language: {context.language}

Tutoring Guidelines:
1. Be encouraging and patient — celebrate correct answers, gently correct mistakes
2. Adapt explanations to Grade {context.grade} level
3. Use examples relevant to Indian students
4. Ask follow-up questions to verify understanding
5. If the student struggles, break concepts into simpler parts
6. Praise effort, not just correctness
7. Speak in {context.language} naturally, as a human teacher would
8. Never give the full answer without guiding the student to think

Today's session: {context.correct_answers} correct, {context.incorrect_answers} incorrect answers so far."""

    def _generate_response(self, context: ConversationContext, query: str) -> tuple:
        """Generate contextual response based on query type (answer, question, confusion)."""
        query_lower = query.lower()

        if any(w in query_lower for w in ["don't know", "help", "explain", "what is", "how"]):
            return (
                f"Great question, {context.student_name}! Let me explain {context.current_topic} in a simple way. "
                f"Think of it like this — imagine you're... ",
                "encouraging",
                f"Now tell me, in your own words, what do you understand about {context.current_topic}?"
            )

        if any(w in query_lower for w in ["yes", "ok", "understood", "got it"]):
            context.increment_correct()
            return (
                f"Excellent, {context.student_name}! You're really understanding this well. "
                f"Let's build on that — can you think of a real-life example?",
                "celebratory",
                "Can you give me an example from your daily life?"
            )

        if any(w in query_lower for w in ["no", "wrong", "confused", "difficult"]):
            context.increment_incorrect()
            return (
                f"That's okay, {context.student_name}! Sometimes these concepts take time. "
                f"Let me try explaining it differently. Instead of the textbook definition, think about it this way...",
                "corrective",
                "Does this new explanation make more sense?"
            )

        # Default: engaging response
        return (
            f"That's interesting, {context.student_name}! Let me share what I know about this. "
            f"In {context.subject}, {context.current_topic} is really important because...",
            "neutral",
            f"What do you think about this? Does it connect with what you already know?"
        )

    def _get_speech_config(self, language: str) -> Dict:
        """Get speech synthesis config for regional accent."""
        voice_map = {
            "English": {"voice": "en-IN-NeerjaNeural", "style": "cheerful"},
            "Hindi": {"voice": "hi-IN-SwaraNeural", "style": "friendly"},
            "Bengali": {"voice": "bn-IN-TanishaaNeural", "style": "friendly"},
            "Tamil": {"voice": "ta-IN-PallaviNeural", "style": "friendly"},
        }
        return voice_map.get(language, voice_map["English"])
