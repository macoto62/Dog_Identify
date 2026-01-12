import json
from pathlib import Path
from sqlmodel import Session, select
from app.models import DogBreed
from app.database import engine

def seed_breeds():
    with Session(engine) as session:
        # Check if any breed exists
        statement = select(DogBreed)
        results = session.exec(statement).first()
        if results:
            print("Breeds already exist. Skipping seed.")
            return

        # Load from JSON
        base_dir = Path(__file__).resolve().parent.parent
        data_path = base_dir / "data" / "breeds.json"
        
        if not data_path.exists():
             print(f"Seed file not found: {data_path}")
             return

        with open(data_path, "r", encoding="utf-8") as f:
            breeds_data = json.load(f)
            
        for breed_dict in breeds_data:
            breed = DogBreed(**breed_dict)
            session.add(breed)
        session.commit()
