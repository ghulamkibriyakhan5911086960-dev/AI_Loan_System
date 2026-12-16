
from app.database.connection import engine
from app.database.base import Base

# Import models so SQLAlchemy knows about their tables
from app.database.models import User, LoanApplication


print("Creating database tables...")

Base.metadata.create_all(bind=engine)

print("Database tables created successfully!")
