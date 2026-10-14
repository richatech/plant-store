# Plant Studio Frontend

This is the React storefront for the Plant Store project.

## Overview

The frontend provides a modern shopping experience for browsing plants, viewing product details, adding items to a cart, and progressing through a checkout flow.

## Features

- Landing page and promotional storefront design
- Category-based browsing experience
- Product detail views
- Cart drawer and shopping interactions
- Sign-in and authentication screens
- Admin dashboard layout for internal operations

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- React Router
- Lucide icons and a shadcn-inspired component structure

## Setup

```bash
cd plant-studio
npm install
npm run dev
```

The app runs on `http://localhost:5173` by default.

## Useful Commands

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Notes

- The frontend expects the FastAPI backend to be running locally on port 8000.
- For local testing, make sure the backend is started before using checkout and authentication flows.
