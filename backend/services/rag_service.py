from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from models.db_models import Product
from models.schemas import ProductResult
from utils.embeddings import get_embedding
from utils.vector_store import search


async def search_similar_products(db: AsyncSession, query: str, top_k: int = 5) -> list[ProductResult]:
    embedding = get_embedding(query)
    hits = search(embedding, top_k=top_k)

    if not hits:
        return []

    ids = [pid for pid, _ in hits]
    dist_map = dict(hits)

    result = await db.execute(select(Product).where(Product.id.in_(ids)))
    products = result.scalars().all()

    max_dist = max(dist_map.values()) if dist_map else 1
    if max_dist == 0:
        max_dist = 1

    product_map = {p.id: p for p in products}
    ordered = []
    for pid in ids:
        p = product_map.get(pid)
        if p is None:
            continue
        dist = dist_map[pid]
        score = max(1, int((1 - dist / max_dist) * 100))
        ordered.append(ProductResult(
            id=p.id,
            name=p.name,
            price=p.price,
            image=p.images[0] if p.images else "",
            match_percentage=score,
            why_it_matches=f"Matches your query based on {p.category} category, style tags, and description.",
        ))

    return ordered
