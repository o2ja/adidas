import numpy as np
import faiss
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from models.db_models import Product

_index: faiss.IndexFlatL2 | None = None
_index_product_ids: list[int] | None = None


async def build_index(db: AsyncSession):
    global _index, _index_product_ids

    result = await db.execute(select(Product.id, Product.name, Product.description, Product.category, Product.style_tags, Product.occasion_tags))
    rows = result.all()

    if not rows:
        _index = None
        _index_product_ids = []
        return

    texts = []
    ids = []
    for row in rows:
        tags = ", ".join(row.style_tags + row.occasion_tags)
        text = f"{row.name}. {row.description}. Category: {row.category}. Tags: {tags}"
        texts.append(text)
        ids.append(row.id)

    from utils.embeddings import get_model
    model = get_model()
    embeddings = model.encode(texts, show_progress_bar=False)
    embeddings = np.array(embeddings).astype("float32")

    _index = faiss.IndexFlatL2(384)
    _index.add(embeddings)
    _index_product_ids = ids


def search(query_embedding: list[float], top_k: int = 5) -> list[tuple[int, float]]:
    if _index is None or _index.ntotal == 0:
        return []

    query_vec = np.array([query_embedding]).astype("float32")
    distances, indices = _index.search(query_vec, min(top_k, _index.ntotal))

    results = []
    for dist, idx in zip(distances[0], indices[0]):
        pid = _index_product_ids[idx]
        results.append((pid, float(dist)))
    return results
