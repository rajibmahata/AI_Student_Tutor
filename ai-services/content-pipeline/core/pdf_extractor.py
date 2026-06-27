from azure.ai.documentintelligence import DocumentIntelligenceClient
from azure.core.credentials import AzureKeyCredential
from typing import List
from uuid import uuid4
from ..models.schemas import PdfExtractionRequest, ExtractedChunk


class PdfExtractor:
    def __init__(self, endpoint: str, key: str):
        self.client = DocumentIntelligenceClient(
            endpoint=endpoint,
            credential=AzureKeyCredential(key)
        )

    async def extract(self, request: PdfExtractionRequest) -> List[ExtractedChunk]:
        """Extract text and structure from uploaded PDF."""
        # In real impl: poller = self.client.begin_analyze_document(...)
        # For Phase 2, return sample chunks
        chunks = []
        sample_texts = [
            f"Chapter: {request.chapter} - Introduction to key concepts in {request.subject}.",
            f"This section covers fundamental principles of {request.chapter} for grade {request.grade}.",
            f"Key definitions and terminology related to {request.chapter} in {request.subject}.",
            f"Practical examples and applications of {request.chapter} concepts.",
            f"Summary and review questions for {request.chapter} in {request.subject}.",
        ]
        for i, text in enumerate(sample_texts):
            chunks.append(ExtractedChunk(
                chunk_id=uuid4(),
                content_id=request.content_id,
                text=text,
                sequence=i,
                token_count=len(text.split()),
            ))
        return chunks
