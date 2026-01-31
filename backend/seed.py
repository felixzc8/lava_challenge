from app.database import SessionLocal, engine, Base
from app.models import Product

Base.metadata.create_all(bind=engine)

products = [
    {
        "name": "Air Zoom Pegasus 37",
        "price": 160,
        "image": "/images/air-zoom-pegasus-37.png",
        "rating": 5,
        "review_count": 88,
        "gender": "women",
        "is_new_arrival": True,
    },
    {
        "name": "Maroon Classic",
        "price": 160,
        "image": "/images/maroon-shoe.png",
        "rating": 5,
        "review_count": 88,
        "gender": "men",
        "is_new_arrival": True,
    },
    {
        "name": "Air Max 90 Flyease",
        "price": 160,
        "image": "/images/air-max-90-flyease.png",
        "rating": 5,
        "review_count": 88,
        "gender": "women",
        "is_new_arrival": True,
    },
    {
        "name": "Cosmic Unity",
        "price": 960,
        "original_price": 1160,
        "image": "/images/cosmic-unity.png",
        "rating": 4,
        "review_count": 75,
        "discount": 35,
        "gender": "men",
        "is_new_arrival": True,
    },
    {
        "name": "Air Max 90 Flyease",
        "price": 160,
        "image": "/images/air-max-90-flyease.png",
        "rating": 5,
        "review_count": 88,
        "gender": "men",
        "is_trending": True,
    },
    {
        "name": "Cosmic Unity",
        "price": 960,
        "original_price": 1160,
        "image": "/images/cosmic-unity.png",
        "rating": 4,
        "review_count": 75,
        "discount": 35,
        "gender": "women",
        "is_trending": True,
    },
    {
        "name": "Maroon Classic",
        "price": 160,
        "image": "/images/maroon-shoe.png",
        "rating": 5,
        "review_count": 88,
        "gender": "women",
        "is_trending": True,
    },
    {
        "name": "Air Zoom Pegasus 37",
        "price": 960,
        "original_price": 1160,
        "image": "/images/air-zoom-pegasus-37.png",
        "rating": 4,
        "review_count": 75,
        "discount": 35,
        "gender": "men",
        "is_trending": True,
    },
]

db = SessionLocal()
db.query(Product).delete()
for product_data in products:
    db.add(Product(**product_data))
db.commit()
db.close()

print(f"Seeded {len(products)} products")
