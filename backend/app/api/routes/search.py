
from fastapi import APIRouter

from app.models.schemas import SearchRequest, SearchResponse


router = APIRouter()


@router.post("/search", response_model=SearchResponse)
def search_papers(request: SearchRequest):

    return SearchResponse(
        status="pending",
        query=request.query,
        message="Search endpoint is ready. The recommendation engine will be connected next."
    )

