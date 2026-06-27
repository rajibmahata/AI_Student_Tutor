from dataclasses import dataclass
from typing import Optional, Dict, Any
from uuid import UUID, uuid4


@dataclass
class OcrResult:
    text: str
    confidence: float
    bounding_boxes: list = None
    language: str = "en"


@dataclass
class DiagramAnalysis:
    diagram_type: str  # biology_diagram, physics_graph, chemistry_structure
    labels_correct: int
    labels_total: int
    structure_correct: bool
    feedback: str


@dataclass
class SubjectiveEvaluation:
    answer_id: UUID
    student_answer_text: str
    expected_answer_text: str
    handwriting_text: Optional[str] = None
    diagram_analysis: Optional[DiagramAnalysis] = None
    score: float = 0.0
    max_score: float = 10.0
    accuracy_score: float = 0.0  # factual accuracy
    completeness_score: float = 0.0  # how much of expected answer covered
    clarity_score: float = 0.0  # expression and structure
    feedback_text: str = ""
    status: str = "pending"
