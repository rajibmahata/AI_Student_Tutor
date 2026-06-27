from fastapi import FastAPI
from .core.generator import AssessmentGenerator, AutoGrader
from .models.schemas import AssessmentRequest

app = FastAPI(title="AI Assessment Service", version="1.0.0")

generator = AssessmentGenerator()
grader = AutoGrader()


@app.get("/health")
async def health():
    return {"service": "assessment-ai", "status": "healthy"}


@app.post("/generate")
async def generate_assessment(request: AssessmentRequest):
    """Generate an assessment with mixed question types."""
    assessment = await generator.generate(request)
    return {
        "assessment": {
            "id": str(assessment.assessment_id),
            "title": assessment.title,
            "subject": assessment.subject,
            "chapter": assessment.chapter,
            "total_marks": assessment.total_marks,
            "questions": [
                {
                    "id": str(q.question_id),
                    "type": q.type.value,
                    "text": q.text,
                    "points": q.points,
                    "options": [{"label": o.label, "text": o.text} for o in (q.options or [])] if q.options else None,
                    "match_pairs": [
                        {"left": p.left, "right": p.right} for p in (q.match_pairs or [])
                    ] if q.match_pairs else None,
                }
                for q in assessment.questions
            ]
        }
    }


@app.post("/grade")
async def grade_answer(question_id: str, student_answer: str, correct_answer: str):
    """Grade a single answer."""
    from ..models.schemas import GeneratedQuestion, QuestionType
    from uuid import UUID

    question = GeneratedQuestion(
        question_id=UUID(question_id),
        type=QuestionType.MCQ,
        text="",
        correct_answer=correct_answer
    )

    is_correct = grader.grade(question, student_answer)
    return {
        "question_id": question_id,
        "is_correct": is_correct,
        "student_answer": student_answer
    }
