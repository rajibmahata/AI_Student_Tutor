from dataclasses import dataclass
from typing import List, Optional
from uuid import UUID, uuid4
from datetime import datetime


@dataclass
class PdfExtractionRequest:
    content_id: UUID
    blob_url: str
    title: str
    subject: str
    chapter: str
    grade: int
    language: str


@dataclass
class ExtractedChunk:
    chunk_id: UUID
    content_id: UUID
    text: str
    sequence: int
    token_count: int
    embedding: Optional[List[float]] = None


@dataclass
class GeneratedLesson:
    lesson_id: UUID
    content_id: UUID
    title: str
    summary: str
    key_concepts: List[str]
    explanation: str
    examples: List[str]
    status: str  # pending_review
