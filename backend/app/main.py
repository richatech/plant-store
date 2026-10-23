from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.models.order import Order, OrderItem
from app.models.user import User
from app.routes.auth import router as auth_router
from app.routes.payments import router as payments_router


app = FastAPI(title="Plant Store API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://plant-store-one-nu.vercel.app/",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

app.include_router(auth_router)
app.include_router(payments_router)

@app.get("/api/health")
def health_check():
    return {"status": "ok"}


@app.get("/")
def root():
    return {"message": "Plant Store API"}
