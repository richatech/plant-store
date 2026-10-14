# Plant Store

Plant Store is a full-stack plant e-commerce application built for browsing products, managing a cart, authenticating users, and completing secure checkout flows.

## Stack

- Frontend: React 19 + Vite + Tailwind CSS
- Backend: FastAPI + SQLAlchemy + JWT authentication
- Payments: Razorpay-ready checkout with demo fallback mode
- Database: PostgreSQL-compatible SQLAlchemy models

## Features

- Product landing pages and category browsing
- Shopping cart and checkout flow
- User registration and login
- Protected user profile data
- Payment order creation and verification APIs
- Admin-oriented dashboard structure for store management

## Project Structure

- `backend/` — FastAPI service, database models, auth routes, and payment logic
- `plant-studio/` — React storefront and UI components
- `README.md` — project overview and developer instructions

## Prerequisites

- Node.js 18+ and npm
- Python 3.11+
- A PostgreSQL database or another SQLAlchemy-supported database

## Quick Start

### 1. Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip
pip install -e .
```

Create a `.env` file inside the `backend/` directory with values such as:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/plant_store
JWT_SECRET_KEY=your-super-secret-key
FRONTEND_URL=http://localhost:5173
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
```

Then start the API:

```bash
uvicorn app.main:app --reload
```

### 2. Frontend

```bash
cd plant-studio
npm install
npm run dev
```

The app will run at `http://localhost:5173` by default.

## Useful Commands

```bash
# Backend
cd backend
uvicorn app.main:app --reload

# Frontend
cd plant-studio
npm run dev
npm run build
npm run preview
```

## Notes

- The backend exposes APIs through the FastAPI app and automatically creates database tables on startup.
- The payment route includes a demo checkout mode when Razorpay credentials are not configured.
- The frontend is designed to consume the local API running on the backend service.
