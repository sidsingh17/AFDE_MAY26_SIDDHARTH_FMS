from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional, List


class FeedbackBase(BaseModel):
    participant_name: str = Field(..., min_length=1, max_length=100)
    program_name: str = Field(..., min_length=1, max_length=200)
    rating: int = Field(..., ge=1, le=5)
    comments: Optional[str] = None


class FeedbackCreate(FeedbackBase):
    pass


class FeedbackUpdate(BaseModel):
    participant_name: Optional[str] = Field(None, min_length=1, max_length=100)
    program_name: Optional[str] = Field(None, min_length=1, max_length=200)
    rating: Optional[int] = Field(None, ge=1, le=5)
    comments: Optional[str] = None


class FeedbackResponse(FeedbackBase):
    feedback_id: int
    submitted_at: datetime

    class Config:
        from_attributes = True


class FeedbackListResponse(BaseModel):
    total: int
    feedbacks: List[FeedbackResponse]


class SearchResponse(BaseModel):
    total: int
    results: List[FeedbackResponse]


class StatsResponse(BaseModel):
    total_feedback: int
    average_rating: float
    rating_distribution: dict
