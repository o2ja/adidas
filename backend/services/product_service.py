from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from models.db_models import Product
from models.schemas import ProductResult


async def get_all_products(db: AsyncSession) -> list[ProductResult]:
    result = await db.execute(select(Product))
    return [ProductResult(
        id=p.id,
        name=p.name,
        price=p.price,
        image=p.images[0] if p.images else "",
        match_percentage=100,
        why_it_matches="",
    ) for p in result.scalars().all()]


async def get_product_by_id(db: AsyncSession, product_id: int) -> ProductResult | None:
    result = await db.execute(select(Product).where(Product.id == product_id))
    p = result.scalar_one_or_none()
    if p is None:
        return None
    return ProductResult(
        id=p.id,
        name=p.name,
        price=p.price,
        image=p.images[0] if p.images else "",
        match_percentage=100,
        why_it_matches="",
    )
