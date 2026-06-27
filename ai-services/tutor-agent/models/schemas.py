from dataclasses import dataclass, field
from typing import List, Optional, Dict
from uuid import UUID, uuid4
from datetime import datetime
from enum import Enum


class ConversationRole(str, Enum):
    STUDENT = "student"
    TUTOR = "tutor"
    SYSTEM = "system"


@dataclass
class ConversationTurn:
    role: ConversationRole
    content: str
    timestamp: datetime = field(default_factory=datetime.utcnow)


@dataclass
class ConversationContext:
    session_id: UUID
    student_id: UUID
    student_name: str
    subject: str
    chapter: str
    grade: int
    language: str
    turns: List[ConversationTurn] = field(default_factory=list)
    current_topic: str = ""
    concepts_discussed: List[str] = field(default_factory=list)
    correct_answers: int = 0
    incorrect_answers: int = 0
    student_engagement: float = 1.0

    def add_turn(self, role: ConversationRole, content: str):
        self.turns.append(ConversationTurn(role=role, content=content))

    def get_history(self, max_turns: int = 10) -> str:
        recent = self.turns[-max_turns:]
        return "\n".join([f"{t.role.value}: {t.content}" for t in recent])

    def increment_correct(self):
        self.correct_answers += 1

    def increment_incorrect(self):
        self.incorrect_answers += 1


@dataclass
class TutorResponse:
    text: str
    tone: str  # encouraging, neutral, corrective, celebratory
    follow_up_question: Optional[str] = None
    key_concept: Optional[str] = None
    speech_synthesis_config: Optional[Dict] = None
