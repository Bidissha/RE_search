from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import search
from app.services.recommendation_service import recommendation_service

@asynccontextmanager
async def lifespan(app: FastAPI):
    recommendation_service.load_model()
    yield

app = FastAPI(
    title="Research Paper Recommendation API",
    description="API for recommending relevant research papers",
    version="1.0.0",
     lifespan=lifespan
)

# CORS configuration

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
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
        "status": "healthy",
        "model_loaded": recommendation_service.vectorizer is not None
    }
