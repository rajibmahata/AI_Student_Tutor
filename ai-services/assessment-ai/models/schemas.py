from dataclasses import dataclass
from typing import List, Optional
from uuid import UUID
from enum import Enum


class QuestionType(str, Enum):
    MCQ = "MCQ"
    FILL_IN_BLANK = "FillInBlank"
    MATCH = "MatchTheFollowing"


@dataclass
class McqOption:
    label: str
    text: str
    is_correct: bool


@dataclass
class MatchPair:
    left: str
    right: str


@dataclass
class GeneratedQuestion:
    question_id: UUID
    type: QuestionType
    text: str
    points: int = 1
    correct_answer: Optional[str] = None
    options: Optional[List[McqOption]] = None
    match_pairs: Optional[List[MatchPair]] = None


@dataclass
class AssessmentRequest:
    content_id: UUID
    subject: str
    chapter: str
    grade: int
    question_count: int = 15
    language: str = "English"


@dataclass
class GeneratedAssessment:
    assessment_id: UUID
    title: str
    subject: str
    chapter: str
    grade: int
    questions: List[GeneratedQuestion]
    total_marks: int
