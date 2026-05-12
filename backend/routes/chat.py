import logging
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from db.database import get_db
from models.schemas import ChatRequest, ChatResponse
from services.rag_service import search_similar_products
from services.ai_assistant import get_chat_response

logger = logging.getLogger(__name__)

router = APIRouter(tags=["chat"])


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest, db: AsyncSession = Depends(get_db)):
    try:
        products = await search_similar_products(db, request.message, top_k=5)
    except Exception:
        logger.exception("RAG search failed, continuing without product context")
        products = []
    response = await get_chat_response(
        message=request.message,
        history=request.conversation_history,
        products=products,
    )
    return response
