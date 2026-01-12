from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import create_db_and_tables
from app import models
from app.seed import seed_breeds
from app.api import breeds, quiz

@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db_and_tables()
    seed_breeds()
    yield

app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(breeds.router, prefix="/api/v1/breeds", tags=["breeds"])
app.include_router(quiz.router, prefix="/api/v1/quiz", tags=["quiz"])

@app.get("/")
def read_root():
    return {"Hello": "Paw Identify API"}
