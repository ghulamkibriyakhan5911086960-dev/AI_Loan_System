from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes import prediction, auth


app = FastAPI(
    title="AI Loan Approval System",
    description="Machine Learning Based Loan Approval API",
    version="1.0.0"
)


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register API routers
app.include_router(prediction.router)
app.include_router(auth.router)


@app.get("/")
def home():

    return {
        "message": "AI Loan Approval System API is running!",
        "status": "success"
    }