import os
from pathlib import Path


from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.engine import URL
from sqlalchemy.orm import sessionmaker
from app.database.base import Base

# find the backend directories

BASE_DIR = Path(__file__).resolve().parents[2]

load_dotenv(BASE_DIR / ".env")

# Read db credentials

DATABASE_URL = URL.create(
    drivername="postgresql+psycopg",
    username=os.getenv("DB_USER", "postgres"),
    password=os.getenv("DB_PASSWORD"),
    host=os.getenv("DB_HOST"),
    port=int(os.getenv("DB_PORT","5432")),
    database=os.getenv("DB_NAME")
)

engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True
)

# Create database session 

SessionLocal = sessionmaker(
    autocommit = False,
    autoflush= True,
    bind=engine
)
# create database dependency

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()