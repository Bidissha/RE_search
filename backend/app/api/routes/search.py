from fastapi import APIRouter, HTTPException

from app.models.schemas import SearchRequest, SearchResponse
from app.services.recommendation_service import recommendation_service

router = APIRouter()

@router.post("/search", response_model=SearchResponse)
def search_papers(request: SearchRequest):

    try:
        recommendations = recommendation_service.recommend_papers(
            query=request.query,
            top_n=5
        )

        if not recommendations:
            return SearchResponse(
                status="no_results",
                query=request.query,
                total_results=0,
                recommendations=[],
                message="No matching papers found. Please try another research topic."
            )

        return SearchResponse(
            status="success",
            query=request.query,
            total_results=len(recommendations),
            recommendations=recommendations,
            message="Research paper recommendations generated successfully."
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Recommendation error: {str(e)}"
        )
