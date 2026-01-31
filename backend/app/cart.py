from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from . import models, schemas
from .database import get_db

router = APIRouter(prefix="/api/cart", tags=["cart"])


@router.get("/", response_model=list[schemas.CartItem])
def get_cart(user_id: int, db: Session = Depends(get_db)):
    items = db.query(models.CartItem).filter(models.CartItem.user_id == user_id).all()
    result = []
    for item in items:
        product = db.query(models.Product).filter(models.Product.id == item.product_id).first()
        result.append({
            "id": item.id,
            "user_id": item.user_id,
            "product_id": item.product_id,
            "quantity": item.quantity,
            "product": product,
        })
    return result


@router.post("/", response_model=schemas.CartItem)
def add_to_cart(user_id: int, item: schemas.CartItemCreate, db: Session = Depends(get_db)):
    existing = db.query(models.CartItem).filter(
        models.CartItem.user_id == user_id,
        models.CartItem.product_id == item.product_id
    ).first()
    if existing:
        existing.quantity += item.quantity
        db.commit()
        db.refresh(existing)
        cart_item = existing
    else:
        cart_item = models.CartItem(user_id=user_id, product_id=item.product_id, quantity=item.quantity)
        db.add(cart_item)
        db.commit()
        db.refresh(cart_item)
    product = db.query(models.Product).filter(models.Product.id == cart_item.product_id).first()
    return {
        "id": cart_item.id,
        "user_id": cart_item.user_id,
        "product_id": cart_item.product_id,
        "quantity": cart_item.quantity,
        "product": product,
    }


@router.delete("/{item_id}")
def remove_from_cart(item_id: int, user_id: int, db: Session = Depends(get_db)):
    item = db.query(models.CartItem).filter(
        models.CartItem.id == item_id,
        models.CartItem.user_id == user_id
    ).first()
    if not item:
        raise HTTPException(status_code=404, detail="Cart item not found")
    db.delete(item)
    db.commit()
    return {"detail": "Item removed from cart"}
