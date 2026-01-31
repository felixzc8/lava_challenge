from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    email: str
    username: str
    password: str


class UserLogin(BaseModel):
    email: str
    password: str


class User(BaseModel):
    id: int
    email: str
    username: str

    class Config:
        from_attributes = True


class ProductBase(BaseModel):
    name: str
    price: float
    original_price: float | None = None
    image: str
    rating: int = 5
    review_count: int = 0
    discount: int | None = None
    category: str | None = None
    gender: str | None = None
    is_trending: bool = False
    is_new_arrival: bool = False


class ProductCreate(ProductBase):
    pass


class Product(ProductBase):
    id: int

    class Config:
        from_attributes = True


class CartItemCreate(BaseModel):
    product_id: int
    quantity: int = 1


class CartItem(BaseModel):
    id: int
    user_id: int
    product_id: int
    quantity: int
    product: Product

    class Config:
        from_attributes = True


class FavoriteCreate(BaseModel):
    product_id: int


class Favorite(BaseModel):
    id: int
    user_id: int
    product_id: int
    product: Product

    class Config:
        from_attributes = True
