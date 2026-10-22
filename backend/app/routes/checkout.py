import os
from typing import List

from fastapi import APIRouter
from pydantic import BaseModel

try:
    import stripe
except ImportError:  # pragma: no cover
    stripe = None

router = APIRouter(prefix="/api")


class CheckoutItem(BaseModel):
    id: int
    name: str
    price: float
    quantity: int
    image: str | None = None


class CheckoutRequest(BaseModel):
    items: List[CheckoutItem]


def _build_demo_checkout_url(amount: float) -> str:
    return (
        "https://example.com/demo-checkout?"
        f"total={amount:.2f}&mode=demo&status=success"
    )


@router.post("/create-checkout-session")
async def create_checkout_session(payload: CheckoutRequest):
    total = round(sum(item.price * item.quantity for item in payload.items), 2)
    secret_key = os.getenv("STRIPE_SECRET_KEY")

    if not secret_key or stripe is None:
        return {
            "checkoutUrl": _build_demo_checkout_url(total),
            "demo": True,
            "message": "Demo checkout mode active. Add STRIPE_SECRET_KEY to use live Stripe test mode.",
        }

    stripe.api_key = secret_key

    session = stripe.checkout.Session.create(
        mode="payment",
        line_items=[
            {
                "price_data": {
                    "currency": "usd",
                    "product_data": {
                        "name": item.name,
                    },
                    "unit_amount": int(item.price * 100),
                },
                "quantity": item.quantity,
            }
            for item in payload.items
        ],
        success_url="http://localhost:5173/?checkout=success",
        cancel_url="http://localhost:5173/?checkout=cancelled",
    )

    return {
        "checkoutUrl": session.url,
        "demo": False,
    }
