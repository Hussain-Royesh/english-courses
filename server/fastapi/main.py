from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
from .data import SAMPLE_CLASSES, SAMPLE_TEACHERS, SAMPLE_OPPORTUNITIES

app = FastAPI(title="English Courses API (FastAPI)")


class ContactIn(BaseModel):
    name: str
    email: str
    message: str


@app.get("/api/classes", response_model=List[dict])
def get_classes():
    return SAMPLE_CLASSES


@app.get("/api/teachers", response_model=List[dict])
def get_teachers():
    return SAMPLE_TEACHERS


@app.get("/api/opportunities", response_model=List[dict])
def get_opportunities():
    return SAMPLE_OPPORTUNITIES


@app.post("/api/contact")
def post_contact(payload: ContactIn):
    # In a real app you'd persist or send an email. Here we just echo back for demo.
    return {"status": "ok", "received": payload.dict()}
