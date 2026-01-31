from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routes import router
from .auth import router as auth_router
from .cart import router as cart_router
from .favorites import router as favorites_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Shoe Store API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)
app.include_router(auth_router)
app.include_router(cart_router)
app.include_router(favorites_router)


@app.get("/")
def root():
    return {"message": "Shoe Store API"}
