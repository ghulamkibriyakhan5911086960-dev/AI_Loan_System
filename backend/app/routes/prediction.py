
from pathlib import Path

import joblib
import pandas as pd

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status
)

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.schemas.loan import (
    LoanApplication,
    LoanApplicationHistory
)

from app.database.connection import get_db

from app.database.models import (
    LoanApplication as LoanApplicationModel,
    User
)

from app.core.dependencies import get_current_user


# Create loan prediction router
router = APIRouter(
    prefix="/api/v1/loan",
    tags=["Loan Prediction"]
)


# Locate the saved ML model
BASE_DIR = Path(__file__).resolve().parents[1]

MODEL_PATH = (
    BASE_DIR
    / "ML"
    / "saved_models"
    / "loan_approval_model.joblib"
)


# Check whether the model exists
if not MODEL_PATH.exists():
    raise FileNotFoundError(
        f"Model not found at: {MODEL_PATH}"
    )


# Load the trained model once when the application starts
model = joblib.load(MODEL_PATH)


# AUTHENTICATED LOAN PREDICTION
@router.post("/predict")
def predict_loan(
    application: LoanApplication,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    # Convert incoming loan data into a DataFrame
    input_data = pd.DataFrame(
        [application.model_dump()]
    )

    # Generate prediction
    prediction = model.predict(input_data)[0]

    # Generate class probabilities
    probabilities = model.predict_proba(input_data)[0]

    probability_results = {
        str(label): round(float(probability), 4)
        for label, probability in zip(
            model.classes_,
            probabilities
        )
    }

    # Convert application data into a dictionary
    application_data = application.model_dump()

    # Create a new database application record
    new_application = LoanApplicationModel(
        user_id=current_user.id,
        **application_data,
        prediction=str(prediction),
        class_probabilities=probability_results
    )

    # Save application in PostgreSQL
    try:
        db.add(new_application)
        db.commit()
        db.refresh(new_application)

    except Exception:
        db.rollback()

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to save the loan application."
        )

    # Return prediction result
    return {
        "status": "success",
        "application_id": new_application.id,
        "user_id": current_user.id,
        "prediction": str(prediction),
        "class_probabilities": probability_results,
        "notice": (
            "Experimental model output. "
            "Not a binding lending decision."
        )
    }


# GET USER-SPECIFIC LOAN HISTORY
@router.get(
    "/history",
    response_model=list[LoanApplicationHistory]
)
def get_loan_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    # Retrieve only the current user's applications
    statement = (
        select(LoanApplicationModel)
        .where(
            LoanApplicationModel.user_id == current_user.id
        )
        .order_by(
            LoanApplicationModel.created_at.desc()
        )
    )

    # Execute the query
    applications = db.scalars(statement).all()

    return applications
