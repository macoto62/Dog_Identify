from typing import List, Optional
from uuid import UUID, uuid4
from sqlmodel import Field, SQLModel, Relationship

class BreedTraitLink(SQLModel, table=True):
    breed_id: UUID = Field(foreign_key="dogbreed.id", primary_key=True)
    trait_id: Optional[int] = Field(default=None, foreign_key="trait.id", primary_key=True)

class Trait(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    category: str
    label: str
    
    breeds: List["DogBreed"] = Relationship(back_populates="traits", link_model=BreedTraitLink)

class DogBreed(SQLModel, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    name: str
    image_url: str
    energy_level: int = Field(ge=1, le=5)
    care_complexity: int = Field(ge=1, le=5)
    temperament_description: str
    description: str
    min_height_cm: float
    max_height_cm: float
    min_weight_kg: float
    max_weight_kg: float
    min_life_expectancy: int = Field(default=10)
    max_life_expectancy: int = Field(default=15)
    
    traits: List[Trait] = Relationship(back_populates="breeds", link_model=BreedTraitLink)
