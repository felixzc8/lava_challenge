from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from . import models, schemas
from .database import get_db

router = APIRouter(prefix="/api/favorites", tags=["favorites"])


@router.get("/", response_model=list[schemas.Favorite])
def get_favorites(user_id: int, db: Session = Depends(get_db)):
    items = db.query(models.Favorite).filter(models.Favorite.user_id == user_id).all()
    result = []
    for item in items:
        product = db.query(models.Product).filter(models.Product.id == item.product_id).first()
        result.append({
            "id": item.id,
            "user_id": item.user_id,
            "product_id": item.product_id,
            "product": product,
        })
    return result


@router.post("/", response_model=schemas.Favorite)
def add_to_favorites(user_id: int, item: schemas.FavoriteCreate, db: Session = Depends(get_db)):
    existing = db.query(models.Favorite).filter(
        models.Favorite.user_id == user_id,
        models.Favorite.product_id == item.product_id
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Already in favorites")
    favorite = models.Favorite(user_id=user_id, product_id=item.product_id)
    db.add(favorite)
    db.commit()
    db.refresh(favorite)
    product = db.query(models.Product).filter(models.Product.id == favorite.product_id).first()
    return {
        "id": favorite.id,
        "user_id": favorite.user_id,
        "product_id": favorite.product_id,
        "product": product,
    }


@router.delete("/{product_id}")
def remove_from_favorites(product_id: int, user_id: int, db: Session = Depends(get_db)):
    item = db.query(models.Favorite).filter(
        models.Favorite.product_id == product_id,
        models.Favorite.user_id == user_id
    ).first()
    if not item:
        raise HTTPException(status_code=404, detail="Favorite not found")
    db.delete(item)
    db.commit()
    return {"detail": "Removed from favorites"}
