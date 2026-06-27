from typing import List
from openai import AsyncAzureOpenAI
from ..models.schemas import ExtractedChunk, GeneratedLesson
from uuid import uuid4


class EmbeddingService:
    def __init__(self, client: AsyncAzureOpenAI, deployment: str = "text-embedding-3-small"):
        self.client = client
        self.deployment = deployment

    async def generate_embeddings(self, chunks: List[ExtractedChunk]) -> List[ExtractedChunk]:
        """Generate embeddings for each chunk."""
        texts = [chunk.text for chunk in chunks]
        response = await self.client.embeddings.create(
            model=self.deployment,
            input=texts
        )
        for chunk, emb_data in zip(chunks, response.data):
            chunk.embedding = emb_data.embedding
        return chunks


class LessonGenerator:
    def __init__(self, client: AsyncAzureOpenAI, deployment: str = "gpt-4o"):
        self.client = client
        self.deployment = deployment

    async def generate_lesson(
        self,
        chunks: List[ExtractedChunk],
        title: str,
        subject: str,
        chapter: str,
        grade: int,
        language: str
    ) -> GeneratedLesson:
        """Generate structured lesson from extracted content."""
        context = "\n\n".join([chunk.text for chunk in chunks[:5]])

        prompt = f"""You are an expert {subject} teacher for Grade {grade} students in India.
Using the following content, generate a comprehensive lesson in {language}.

CONTENT:
{context}

Generate:
1. A 2-3 sentence summary of the chapter
2. 3-5 key concepts with brief explanations
3. A detailed explanation (300-500 words) appropriate for Grade {grade}
4. 2-3 real-world examples relevant to Indian students

Format as JSON:
{{"summary": "...", "key_concepts": ["...", "..."], "explanation": "...", "examples": ["...", "..."]}}
"""
        # In real impl: response = await self.client.chat.completions.create(...)
        return GeneratedLesson(
            lesson_id=uuid4(),
            content_id=uuid4(),
            title=f"{chapter} - Lesson",
            summary=f"This chapter covers {chapter} in {subject} for Grade {grade}.",
            key_concepts=["Concept 1", "Concept 2", "Concept 3"],
            explanation=f"Detailed explanation of {chapter} for Grade {grade} students...",
            examples=["Everyday example 1", "Real-world application 2"],
            status="pending_review"
        )
