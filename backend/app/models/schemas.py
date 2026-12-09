
from pydantic import BaseModel, Field


class SearchRequest(BaseModel):
    query: str = Field(
        min_length=2,
        max_length=500,
        description="Research topic entered by the user"
    )


class SearchResponse(BaseModel):
    status: str
    query: str
    message: str
