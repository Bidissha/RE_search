from pydantic import BaseModel, Field


class SearchRequest(BaseModel):
    query: str = Field(
        min_length=2,
        max_length=500,
        description="Research topic entered by the user"
    )


class PaperRecommendation(BaseModel):
    title: str
    summary: str
    published_date: str
    similarity: float


class SearchResponse(BaseModel):
    status: str
    query: str
    total_results: int
    recommendations: list[PaperRecommendation]
    message: str