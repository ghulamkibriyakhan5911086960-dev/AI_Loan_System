from pathlib import Path

import joblib
import pandas as pd


from fastapi import APIRouter
from app.schemas.loan import LoanApplication

router = APIRouter(
    prefix = "/api/v1/loan",
    tags = ["Loan Prediction"]
)

BASE_DIR = Path(__file__).resolve().parents[1]

MODEL_PATH = (
    BASE_DIR
    /"ML"
    /"saved_models"
    /"loan_approval_model.joblib"
)


if not MODEL_PATH.exists():
    raise FileNotFoundError(
        f"Model not found at:{MODEL_PATH}"
    )

# Load the model when app starts

model = joblib.load(MODEL_PATH)

# prediction endpoint

@router.post("/predict")
def predict_loan(application : LoanApplication):
    input_data = pd.DataFrame(
        [application.model_dump()]
    )

    prediction = model.predict(input_data)[0]
    probabilities = model.predict_proba(input_data)[0]

    probability_results = {
    str(label):round(float(probability),4)
    for label,probability in zip(
    model.classes_,
    probabilities
    )
}

    return {
        "status" : "Success",
        "prediction" : str(prediction),
        "class_prababilities" : probability_results,
        "notice" : "erimental model output. Not a binding lending decision."
    }

