from typing import Literal

from pydantic import BaseModel


class ProductResponse(BaseModel):
    id: int
    name: str
    slug: str
    description: str
    price: float
    category: str
    gender: str
    colors: list[str]
    sizes: list[str]
    images: list[str]
    style_tags: list[str]
    occasion_tags: list[str]
    features: list[str]
    materials: list[str]
    stock: int
    rating: float
    review_count: int

    model_config = {"from_attributes": True}


class Message(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class ChatRequest(BaseModel):
    message: str
    conversation_history: list[Message] = []


class ProductResult(BaseModel):
    id: int
    name: str
    price: float
    image: str
    match_percentage: int
    why_it_matches: str


class ExtractedFilters(BaseModel):
    budget_max: float | None = None
    style: str | None = None
    occasion: str | None = None
    color: str | None = None
    size: str | None = None
    category: str | None = None


class ChatResponse(BaseModel):
    reply: str
    products_found: list[ProductResult]
    extracted_filters: ExtractedFilters
    follow_up: str
    error: bool = False
