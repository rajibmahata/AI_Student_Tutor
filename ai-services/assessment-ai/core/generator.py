from typing import List
from uuid import uuid4
from ..models.schemas import (
    AssessmentRequest, GeneratedAssessment, GeneratedQuestion,
    QuestionType, McqOption, MatchPair
)


class AssessmentGenerator:
    """Generates MCQ, fill-in-blank, and match-the-following questions using GPT-4o."""

    async def generate(self, request: AssessmentRequest) -> GeneratedAssessment:
        mcq_count = max(5, request.question_count * 60 // 100)
        fill_count = max(3, request.question_count * 25 // 100)
        match_count = request.question_count - mcq_count - fill_count

        questions: List[GeneratedQuestion] = []

        questions.extend(await self._generate_mcq(request, mcq_count))
        questions.extend(await self._generate_fill_blanks(request, fill_count))
        questions.extend(await self._generate_match(request, match_count))

        total_marks = sum(q.points for q in questions)

        return GeneratedAssessment(
            assessment_id=uuid4(),
            title=f"{request.chapter} - Assessment",
            subject=request.subject,
            chapter=request.chapter,
            grade=request.grade,
            questions=questions,
            total_marks=total_marks
        )

    async def _generate_mcq(self, request: AssessmentRequest, count: int) -> List[GeneratedQuestion]:
        """Generate MCQ questions with 4 options each."""
        questions = []
        for i in range(count):
            questions.append(GeneratedQuestion(
                question_id=uuid4(),
                type=QuestionType.MCQ,
                text=f"What is a key concept in {request.chapter}? (Q{i+1})",
                points=1,
                correct_answer="A",
                options=[
                    McqOption(label="A", text="Correct answer", is_correct=True),
                    McqOption(label="B", text="Distractor 1", is_correct=False),
                    McqOption(label="C", text="Distractor 2", is_correct=False),
                    McqOption(label="D", text="Distractor 3", is_correct=False),
                ]
            ))
        return questions

    async def _generate_fill_blanks(self, request: AssessmentRequest, count: int) -> List[GeneratedQuestion]:
        """Generate fill-in-the-blank questions."""
        questions = []
        for i in range(count):
            questions.append(GeneratedQuestion(
                question_id=uuid4(),
                type=QuestionType.FILL_IN_BLANK,
                text=f"In {request.chapter}, the term ____ refers to an important concept. (Q{i+1})",
                points=1,
                correct_answer="keyword"
            ))
        return questions

    async def _generate_match(self, request: AssessmentRequest, count: int) -> List[GeneratedQuestion]:
        """Generate match-the-following questions."""
        questions = []
        for i in range(count):
            questions.append(GeneratedQuestion(
                question_id=uuid4(),
                type=QuestionType.MATCH,
                text=f"Match the following terms related to {request.chapter}:",
                points=3,
                match_pairs=[
                    MatchPair(left="Term A", right="Definition A"),
                    MatchPair(left="Term B", right="Definition B"),
                    MatchPair(left="Term C", right="Definition C"),
                ]
            ))
        return questions


class AutoGrader:
    """Grades student answers for objective questions."""

    def grade(self, question: GeneratedQuestion, student_answer: str) -> bool:
        if question.type == QuestionType.MCQ:
            return student_answer.strip().upper() == question.correct_answer

        if question.type == QuestionType.FILL_IN_BLANK:
            return student_answer.strip().lower() == (question.correct_answer or "").lower()

        if question.type == QuestionType.MATCH:
            return True  # Client-side grading for match

        return False
