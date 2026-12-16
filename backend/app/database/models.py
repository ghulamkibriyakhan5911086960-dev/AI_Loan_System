
from datetime import datetime

from sqlalchemy import (
    Boolean,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    JSON,
    String,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base


# USER TABLE
class User(Base):

    __tablename__ = "users"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True
    )

    full_name: Mapped[str] = mapped_column(
        String(100),
        nullable=False
    )

    email: Mapped[str] = mapped_column(
        String(150),
        unique=True,
        index=True,
        nullable=False
    )

    hashed_password: Mapped[str] = mapped_column(
        String(255),
        nullable=False
    )

    role: Mapped[str] = mapped_column(
        String(20),
        default="user",
        nullable=False
    )

    is_active: Mapped[bool] = mapped_column(
        Boolean,
        default=True, 
        nullable=False
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow
    )

    # One user can have multiple loan applications
    loan_applications: Mapped[list["LoanApplication"]] = relationship(
        back_populates="owner")
    


# LOAN APPLICATION TABLE
class LoanApplication(Base):

    __tablename__ = "loan_applications"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False
    )

    no_of_dependents: Mapped[int] = mapped_column(
        Integer,
        nullable=False
    )

    education: Mapped[str] = mapped_column(
        String(30),
        nullable=False
    )

    self_employed: Mapped[str] = mapped_column(
        String(10),
        nullable=False
    )

    income_annum: Mapped[float] = mapped_column(
        Float,
        nullable=False
    )

    loan_amount: Mapped[float] = mapped_column(
        Float,
        nullable=False
    )

    loan_term: Mapped[float] = mapped_column(
        Float,
        nullable=False
    )

    cibil_score: Mapped[float] = mapped_column(
        Float,
        nullable=False
    )

    residential_assets_value: Mapped[float] = mapped_column(
        Float,
        nullable=False
    )

    commercial_assets_value: Mapped[float] = mapped_column(
        Float,
        nullable=False
    )

    luxury_assets_value: Mapped[float] = mapped_column(
        Float,
        nullable=False
    )

    bank_asset_value: Mapped[float] = mapped_column(
        Float,
        nullable=False
    )

    prediction: Mapped[str] = mapped_column(
        String(20),
        nullable=False
    )

    class_probabilities: Mapped[dict] = mapped_column(
        JSON,
        nullable=False
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow
    )

    # Each application belongs to one user
    owner: Mapped["User"] = relationship(
        back_populates="loan_applications"
    )
