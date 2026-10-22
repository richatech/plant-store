# Plant Store Backend

This directory contains the FastAPI backend for the Plant Store project.

## Overview

The backend powers the storefront with user authentication, order handling, payment processing, and database-backed persistence.

## Main Features

- JWT-based login and user registration
- Protected user profile endpoints
- Database models for users and orders
- Payment order creation and verification endpoints
- CORS setup for the frontend dev server

## Tech Stack

- FastAPI
- SQLAlchemy
- PostgreSQL-compatible database
- Pydantic settings
- JWT authentication
- Stripe payment integration support

## Setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
# or: pip install -e .
```

The project dependencies are also tracked in `requirements.txt` for quick local setup.

Create a `.env` file in this folder with environment variables such as:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/plant_store
JWT_SECRET_KEY=change-me
JWT_ALGORITHM=HS256
FRONTEND_URL=http://localhost:5173
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret
```

## Run the Server

```bash
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000` by default.

## API Notes

- Health check route: `GET /api/health`
- Auth routes: `/auth/register`, `/auth/login`, `/auth/me`
- Payment routes: `/api/payments/create-order`, `/api/payments/verify`, `/api/payments/status/{order_ref}`

## Development Notes

- Database tables are created on app startup by the SQLAlchemy metadata setup.
- If Razorpay credentials are missing, the payment endpoints fall back to a demo checkout mode for local development.
