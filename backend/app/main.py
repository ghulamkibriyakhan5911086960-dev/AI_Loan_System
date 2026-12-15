
from fastapi import FastAPI

from app.routes import prediction


app = FastAPI(
    title="AI Loan Approval System",
    description="Machine Learning Based Loan Approval API",
    version="1.0.0"
)


# Register prediction router
app.include_router(prediction.router)


@app.get("/")
def home():

    return {
        "message": "AI Loan Approval System API is running!",
        "status": "success"
    }
