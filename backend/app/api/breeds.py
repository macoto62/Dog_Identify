from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from app.database import get_session
from app.models import DogBreed

router = APIRouter()

@router.get("/", response_model=List[DogBreed])
def read_breeds(session: Session = Depends(get_session)):
    breeds = session.exec(select(DogBreed)).all()
    return breeds

@router.get("/{breed_id}", response_model=DogBreed)
def read_breed(breed_id: str, session: Session = Depends(get_session)):
    from uuid import UUID
    try:
        breed_uuid = UUID(breed_id)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid UUID format")
        
    breed = session.get(DogBreed, breed_uuid)
    if not breed:
        raise HTTPException(status_code=404, detail="Breed not found")
    return breed
