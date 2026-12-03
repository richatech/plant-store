from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.plant_assistant import answer_plant_question

router = APIRouter(prefix="/api/plants", tags=["Plant Assistant"])


class PlantQuestionRequest(BaseModel):
    question: str


@router.post("/chat")
def chat_with_plant_assistant(payload: PlantQuestionRequest):
    question = (payload.question or "").strip()

    if not question:
        raise HTTPException(status_code=400, detail="Question cannot be empty.")

    return {
        "answer": answer_plant_question(question),
        "source": "plant-care-assistant",
    }
