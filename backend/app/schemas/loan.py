
from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict


# INPUT SCHEMA
class LoanApplication(BaseModel):

    no_of_dependents: int
    education: Literal["Graduate", "Not Graduate"]
    self_employed: Literal["Yes", "No"]

    income_annum: float
    loan_amount: float
    loan_term: float
    cibil_score: float

    residential_assets_value: float
    commercial_assets_value: float
    luxury_assets_value: float
    bank_asset_value: float


# RESPONSE SCHEMA FOR LOAN HISTORY
class LoanApplicationHistory(BaseModel):

    id: int

    no_of_dependents: int
    education: str
    self_employed: str

    income_annum: float
    loan_amount: float
    loan_term: float
    cibil_score: float

    residential_assets_value: float
    commercial_assets_value: float
    luxury_assets_value: float
    bank_asset_value: float

    prediction: str
    class_probabilities: dict

    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
