from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, cast
from sqlalchemy.dialects.postgresql import JSONB
from models.db_models import Product
from models.schemas import ProductResponse
from db.database import get_db

router = APIRouter(tags=["products"])


@router.get("/products", response_model=list[ProductResponse])
async def list_products(
    category: str | None = Query(None, description="Filter by category"),
    gender: str | None = Query(None, description="Filter by gender"),
    min_price: float | None = Query(None, description="Minimum price"),
    max_price: float | None = Query(None, description="Maximum price"),
    style_tag: str | None = Query(None, description="Filter by style tag"),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Product)

    if category:
        stmt = stmt.where(Product.category == category)
    if gender:
        stmt = stmt.where(Product.gender == gender)
    if min_price is not None:
        stmt = stmt.where(Product.price >= min_price)
    if max_price is not None:
        stmt = stmt.where(Product.price <= max_price)
    if style_tag:
        stmt = stmt.where(cast(Product.style_tags, JSONB).contains([style_tag]))

    result = await db.execute(stmt)
    products = result.scalars().all()
    return products


@router.get("/products/{product_id}", response_model=ProductResponse)
async def get_product(product_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Product).where(Product.id == product_id))
    product = result.scalar_one_or_none()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product
