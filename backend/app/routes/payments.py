import hashlib
import hmac
import uuid
from typing import Any

from fastapi import APIRouter, Depends, HTTPException, Request, status
from pydantic import BaseModel, Field, field_validator
from sqlalchemy.orm import Session

from app.database import get_db, settings
from app.models.order import Order, OrderItem

try:
    import razorpay
except ImportError:  # pragma: no cover
    razorpay = None

router = APIRouter(prefix="/api/payments", tags=["Payments"])


class PaymentItem(BaseModel):
    id: int
    name: str
    price: float
    quantity: int
    image: str | None = None

    @field_validator("price")
    @classmethod
    def validate_price(cls, value: float) -> float:
        if value <= 0:
            raise ValueError("Price must be greater than zero")
        return value

    @field_validator("quantity")
    @classmethod
    def validate_quantity(cls, value: int) -> int:
        if value <= 0:
            raise ValueError("Quantity must be greater than zero")
        return value


class CreateOrderRequest(BaseModel):
    items: list[PaymentItem] = Field(..., min_length=1)
    guest_reference: str | None = None
    customer_email: str | None = None


class VerifyPaymentRequest(BaseModel):
    orderId: str | None = None
    paymentId: str | None = None
    signature: str | None = None
    orderRef: str | None = None


def _calculate_total(items: list[PaymentItem]) -> float:
    return round(sum(item.price * item.quantity for item in items), 2)


def _build_demo_checkout_url(amount: float) -> str:
    return (
        f"{settings.FRONTEND_URL}/?checkout=demo&amount={amount:.2f}&mode=test"
    )


def _get_razorpay_client():
    if razorpay is None:
        raise HTTPException(
            status_code=500,
            detail="Razorpay SDK is not installed.",
        )
    if not settings.RAZORPAY_KEY_ID or not settings.RAZORPAY_KEY_SECRET:
        raise HTTPException(
            status_code=500,
            detail="Razorpay keys are not configured.",
        )
    return razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))


@router.post("/create-order")
def create_order(
    payload: CreateOrderRequest,
    db: Session = Depends(get_db),
):
    if not payload.items:
        raise HTTPException(
            status_code=400,
            detail="Cart is empty.",
        )

    total_amount = _calculate_total(payload.items)
    order_ref = str(uuid.uuid4())
    order = Order(
        order_ref=order_ref,
        customer_email=payload.customer_email,
        guest_reference=payload.guest_reference,
        total_amount=total_amount,
        currency="INR",
        status="pending",
    )
    db.add(order)
    db.flush()

    for item in payload.items:
        order_item = OrderItem(
            order_id=order.id,
            product_id=item.id,
            product_name=item.name,
            quantity=item.quantity,
            unit_price=item.price,
            line_total=item.price * item.quantity,
        )
        db.add(order_item)

    db.commit()
    db.refresh(order)

    amount_in_paise = int(total_amount * 100)

    if not settings.RAZORPAY_KEY_ID or not settings.RAZORPAY_KEY_SECRET or razorpay is None:
        return {
            "demo": True,
            "checkoutUrl": _build_demo_checkout_url(total_amount),
            "orderRef": order_ref,
            "amount": amount_in_paise,
            "currency": "INR",
            "keyId": settings.RAZORPAY_KEY_ID or "rzp_test_demo",
            "status": "demo",
        }

    try:
        client = _get_razorpay_client()
        razorpay_order = client.order.create(
            {
                "amount": amount_in_paise,
                "currency": "INR",
                "receipt": order_ref,
                "payment_capture": 1,
            }
        )
    except Exception as exc:  # pragma: no cover - gateway error path
        db.rollback()
        raise HTTPException(
            status_code=502,
            detail=f"Unable to create Razorpay order: {str(exc)}",
        ) from exc

    order.razorpay_order_id = razorpay_order["id"]
    order.updated_at = order.updated_at
    db.commit()
    db.refresh(order)

    return {
        "demo": False,
        "internalOrderId": order.id,
        "orderRef": order.order_ref,
        "razorpayOrderId": order.razorpay_order_id,
        "amount": amount_in_paise,
        "currency": "INR",
        "keyId": settings.RAZORPAY_KEY_ID,
        "status": "created",
    }


@router.get("/status/{order_ref}")
def get_order_status(order_ref: str, db: Session = Depends(get_db)):
    order = db.query(Order).filter(Order.order_ref == order_ref).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    return {
        "orderRef": order.order_ref,
        "status": order.status,
        "amount": float(order.total_amount),
        "currency": order.currency,
        "razorpayOrderId": order.razorpay_order_id,
        "razorpayPaymentId": order.razorpay_payment_id,
    }


@router.post("/verify")
def verify_payment(
    payload: VerifyPaymentRequest,
    db: Session = Depends(get_db),
):
    if not payload.orderId or not payload.paymentId or not payload.signature:
        raise HTTPException(status_code=400, detail="Missing payment verification fields.")

    order = db.query(Order).filter(Order.razorpay_order_id == payload.orderId).first()
    if not order and payload.orderRef:
        order = db.query(Order).filter(Order.order_ref == payload.orderRef).first()

    if not order:
        raise HTTPException(status_code=404, detail="Order not found for this payment.")

    if order.status == "paid":
        return {"status": "paid", "orderRef": order.order_ref}

    if not settings.RAZORPAY_KEY_SECRET or razorpay is None:
        order.status = "paid"
        order.razorpay_payment_id = payload.paymentId
        order.razorpay_signature = payload.signature
        db.commit()
        return {"status": "paid", "orderRef": order.order_ref, "demo": True}

    client = _get_razorpay_client()
    params = {
        "razorpay_order_id": payload.orderId,
        "razorpay_payment_id": payload.paymentId,
        "razorpay_signature": payload.signature,
    }

    try:
        client.utility.verify_payment_signature(params)
    except Exception as exc:  # pragma: no cover - verification failure path
        order.status = "failed"
        db.commit()
        raise HTTPException(status_code=400, detail="Invalid Razorpay payment signature.") from exc

    try:
        payment = client.payment.fetch(payload.paymentId)
    except Exception as exc:  # pragma: no cover - gateway fetch error path
        raise HTTPException(status_code=502, detail="Unable to confirm the Razorpay payment status.") from exc

    amount_in_paise = int(float(order.total_amount) * 100)
    if payment.get("status") not in {"captured", "authorized"}:
        order.status = "failed"
        db.commit()
        raise HTTPException(status_code=400, detail="Razorpay payment was not captured successfully.")

    if payment.get("amount") != amount_in_paise or payment.get("currency", "INR").upper() != "INR":
        order.status = "failed"
        db.commit()
        raise HTTPException(status_code=400, detail="Payment amount or currency does not match the order.")

    order.status = "paid"
    order.razorpay_payment_id = payload.paymentId
    order.razorpay_signature = payload.signature
    db.commit()

    return {"status": "paid", "orderRef": order.order_ref, "orderId": order.razorpay_order_id}


@router.post("/webhook")
async def payment_webhook(request: Request, db: Session = Depends(get_db)):
    if not settings.RAZORPAY_WEBHOOK_SECRET:
        raise HTTPException(status_code=500, detail="Webhook secret is not configured.")

    body = await request.body()
    signature = request.headers.get("x-razorpay-signature")
    if not signature:
        raise HTTPException(status_code=400, detail="Missing Razorpay webhook signature.")

    expected = hmac.new(
        settings.RAZORPAY_WEBHOOK_SECRET.encode("utf-8"),
        body,
        hashlib.sha256,
    ).hexdigest()

    if not hmac.compare_digest(expected, signature):
        raise HTTPException(status_code=400, detail="Invalid Razorpay webhook signature.")

    try:
        payload = await request.json()
    except Exception:
        payload = {}

    event = payload.get("event")
    payment_entity = payload.get("payload", {}).get("payment", {}).get("entity", {})
    order_id = payment_entity.get("order_id")

    if event in {"payment.captured", "payment.authorized"}:
        order = db.query(Order).filter(Order.razorpay_order_id == order_id).first()
        if order and order.status != "paid":
            order.status = "paid"
            order.razorpay_payment_id = payment_entity.get("id")
            db.commit()
        return {"received": True, "status": "paid"}

    if event == "payment.failed":
        order = db.query(Order).filter(Order.razorpay_order_id == order_id).first()
        if order and order.status != "failed":
            order.status = "failed"
            order.razorpay_payment_id = payment_entity.get("id")
            db.commit()
        return {"received": True, "status": "failed"}

    return {"received": True, "status": "ignored"}
