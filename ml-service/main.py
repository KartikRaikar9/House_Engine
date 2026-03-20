import os
from typing import Optional

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import psycopg2
from psycopg2.extras import register_default_jsonb
from sentence_transformers import SentenceTransformer

load_dotenv()
register_default_jsonb()

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/aeroabode")
MODEL_NAME = os.getenv("MODEL_NAME", "sentence-transformers/all-MiniLM-L6-v2")

app = FastAPI(title="AeroAbode ML Service")

model: Optional[SentenceTransformer] = None


def get_model() -> SentenceTransformer:
  global model
  if model is None:
    model = SentenceTransformer(MODEL_NAME)
  return model


def get_connection():
  return psycopg2.connect(DATABASE_URL)


class EmbedRequest(BaseModel):
  text: str


class UpdateEmbeddingRequest(BaseModel):
  property_id: int


@app.post("/embed")
async def embed(req: EmbedRequest):
  m = get_model()
  emb = m.encode(req.text, normalize_embeddings=True)
  return {"vector": emb.tolist()}


@app.post("/properties/{property_id}/update-embedding")
async def update_property_embedding(property_id: int):
  m = get_model()

  with get_connection() as conn:
    with conn.cursor() as cur:
      cur.execute("SELECT description FROM properties WHERE id = %s", (property_id,))
      row = cur.fetchone()
      if not row:
        raise HTTPException(status_code=404, detail="Property not found")
      description: str = row[0]
      emb = m.encode(description, normalize_embeddings=True)
      emb_list = emb.tolist()
      cur.execute(
        "UPDATE properties SET description_embedding = %s WHERE id = %s",
        (emb_list, property_id),
      )

  return {"ok": True}

