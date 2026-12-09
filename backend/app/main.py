
from fastapi import FastAPI

from app.api.routes import search


app = FastAPI(
    title="Research Paper Recommendation API",
    description="API for recommending relevant research papers",
    version="1.0.0"
)


# Register API routes
app.include_router(
    search.router,
    prefix="/api/v1",
    tags=["Research Paper Search"]
)


@app.get("/")
def home():
    return {
        "message": "Research Paper Recommendation API is running!"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
