from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from app.database import get_session
from app.models import DogBreed
import random
from pydantic import BaseModel
from typing import List

router = APIRouter()

class QuizOption(BaseModel):
    id: str
    name: str

class NewQuizResponse(BaseModel):
    image_url: str
    options: List[QuizOption]
    question_token: str 

class CheckAnswerRequest(BaseModel):
    question_token: str
    selected_breed_id: str

class CheckAnswerResponse(BaseModel):
    is_correct: bool
    correct_breed_id: str
    breed_name: str
    description: str
    image_url: str

@router.get("/new", response_model=NewQuizResponse)
def new_quiz(session: Session = Depends(get_session)):
    breeds = session.exec(select(DogBreed)).all()
    if len(breeds) < 4:
        raise HTTPException(status_code=500, detail="Not enough breeds in database")
    
    # Pick 1 correct
    correct = random.choice(breeds)
    
    # Pick 3 distractors
    distractors = random.sample([b for b in breeds if b.id != correct.id], 3)
    
    options = [correct] + distractors
    random.shuffle(options)
    
    return NewQuizResponse(
        image_url=correct.image_url,
        options=[QuizOption(id=str(b.id), name=b.name) for b in options],
        question_token=str(correct.id)
    )

@router.post("/check", response_model=CheckAnswerResponse)
def check_answer(req: CheckAnswerRequest, session: Session = Depends(get_session)):
    correct_id = req.question_token
    is_correct = (req.selected_breed_id == correct_id)
    
    # Ensure correct_id is a UUID object, not a string, because SQLModel/SQLAlchemy expects UUID type for the PK
    from uuid import UUID
    try:
        breed_uuid = UUID(correct_id)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid UUID format")
        
    breed = session.get(DogBreed, breed_uuid)
    if not breed:
        raise HTTPException(status_code=404, detail="Breed not found")
        
    return CheckAnswerResponse(
        is_correct=is_correct,
        correct_breed_id=str(breed.id),
        breed_name=breed.name,
        description=breed.description, 
        image_url=breed.image_url
    )
