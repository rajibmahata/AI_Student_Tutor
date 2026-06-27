from typing import Optional, Tuple
from ocr.schemas import OcrResult, DiagramAnalysis, SubjectiveEvaluation
from uuid import uuid4


class HandwritingOCR:
    """Reads handwritten text from uploaded images using Azure Document Intelligence."""

    async def read_handwriting(self, image_data: bytes, language: str = "en") -> OcrResult:
        """Extract handwritten text from an image."""
        # In production: Azure Document Intelligence client
        # poller = await doc_intelligence_client.begin_analyze_document("prebuilt-read", image_data)
        # result = await poller.result()
        return OcrResult(
            text="Photosynthesis is the process by which plants convert sunlight into energy. The equation is 6CO2 + 6H2O -> C6H12O6 + 6O2.",
            confidence=0.92,
            language=language
        )


class DiagramAnalyzer:
    """Analyzes student-drawn diagrams using GPT-4o Vision."""

    async def analyze_diagram(self, image_data: bytes, expected_labels: list, diagram_type: str) -> DiagramAnalysis:
        """Analyze a student-drawn diagram against expected elements."""
        # In production: GPT-4o Vision API
        # response = await openai_client.chat.completions.create(
        #     model="gpt-4o",
        #     messages=[{
        #         "role": "user",
        #         "content": [
        #             {"type": "text", "text": f"Analyze this {diagram_type} diagram. Check for: {expected_labels}. Count correct labels, check structure."},
        #             {"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{image_data}"}}
        #         ]
        #     }]
        # )
        return DiagramAnalysis(
            diagram_type=diagram_type,
            labels_correct=len(expected_labels) - 1,
            labels_total=len(expected_labels),
            structure_correct=True,
            feedback="Good diagram! Missing one label. Structure is mostly correct."
        )


class SubjectiveGrader:
    """Evaluates subjective (descriptive) answers against expected criteria."""

    def __init__(self):
        self.ocr = HandwritingOCR()
        self.diagram_analyzer = DiagramAnalyzer()

    async def evaluate_answer(
        self,
        image_data: Optional[bytes],
        expected_answer: str,
        max_score: float = 10.0,
        subject: str = "Science",
        language: str = "en",
        diagram_expected_labels: Optional[list] = None,
        diagram_type: Optional[str] = None
    ) -> SubjectiveEvaluation:
        """Full subjective answer evaluation pipeline."""
        answer_id = uuid4()

        # Step 1: OCR the handwritten text
        handwriting = None
        if image_data:
            handwriting = await self.ocr.read_handwriting(image_data, language)

        # Step 2: Analyze any diagrams
        diagram = None
        if image_data and diagram_expected_labels and diagram_type:
            diagram = await self.diagram_analyzer.analyze_diagram(
                image_data, diagram_expected_labels, diagram_type
            )

        # Step 3: Compare student answer with expected answer
        student_text = handwriting.text if handwriting else ""
        accuracy, completeness, clarity, feedback = self._grade_answer(
            student_text, expected_answer, subject
        )

        # Step 4: Calculate scores
        total_score = (accuracy * 0.4 + completeness * 0.4 + clarity * 0.2) * max_score

        return SubjectiveEvaluation(
            answer_id=answer_id,
            student_answer_text=student_text,
            expected_answer_text=expected_answer,
            handwriting_text=handwriting.text if handwriting else None,
            diagram_analysis=diagram,
            score=round(total_score, 1),
            max_score=max_score,
            accuracy_score=accuracy,
            completeness_score=completeness,
            clarity_score=clarity,
            feedback_text=feedback,
            status="evaluated"
        )

    def _grade_answer(self, student_answer: str, expected_answer: str, subject: str) -> Tuple[float, float, float, str]:
        """Grade a subjective answer against expected text."""
        student_words = set(student_answer.lower().split())
        expected_words = set(expected_answer.lower().split())

        if not expected_words:
            return 0, 0, 0, "No expected answer provided."

        overlap = student_words & expected_words
        completeness = len(overlap) / len(expected_words) if expected_words else 0
        accuracy = min(1.0, completeness * 1.1)
        clarity = 0.8 if len(student_answer) > 20 else 0.4

        if accuracy > 0.8:
            feedback = "Excellent answer! You covered most key points clearly."
        elif accuracy > 0.5:
            feedback = "Good attempt. You mentioned several key points. Try to elaborate more on the process steps."
        else:
            feedback = "Keep trying! Review the chapter again and focus on the key concepts."

        return accuracy, completeness, clarity, feedback
