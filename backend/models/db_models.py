from sqlalchemy import Column, Integer, String, Float, JSON, Text
from db.database import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(500), nullable=False)
    slug = Column(String(500), unique=True, nullable=False)
    description = Column(Text, nullable=False)
    price = Column(Float, nullable=False)
    category = Column(String(50), nullable=False)
    gender = Column(String(20), nullable=False)
    colors = Column(JSON, nullable=False)
    sizes = Column(JSON, nullable=False)
    images = Column(JSON, nullable=False)
    style_tags = Column(JSON, nullable=False)
    occasion_tags = Column(JSON, nullable=False)
    features = Column(JSON, nullable=False)
    materials = Column(JSON, nullable=False)
    stock = Column(Integer, default=100)
    rating = Column(Float, default=4.5)
    review_count = Column(Integer, default=0)
