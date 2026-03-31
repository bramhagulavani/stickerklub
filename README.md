# StickerDrop

Production-ready MERN sticker e-commerce app for students.

## Tech Stack

- Frontend: React 18, React Router v6, Axios, CSS
- Backend: Node.js, Express, JWT auth, Multer uploads
- Database: MongoDB + Mongoose

## Project Structure

- `backend/` API, auth, models, image uploads
- `frontend/` React storefront and admin panel

## Quick Start

### 1) Start Backend

```bash
cd backend
npm install
npm run dev
```

### 2) Start Frontend

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

### backend/.env

```
MONGO_URI=mongodb://localhost:27017/stickerdrop
JWT_SECRET=your_secret_key_here
ADMIN_USERNAME=admin
ADMIN_PASSWORD=yourpassword
PORT=5000
WHATSAPP_NUMBER=91XXXXXXXXXX
FRONTEND_URL=http://localhost:5173
```

### frontend/.env

```
VITE_API_BASE_URL=http://localhost:5000
VITE_WHATSAPP_NUMBER=91XXXXXXXXXX
```

## API Routes

### Public

- `GET /api/stickers`
- `GET /api/stickers/:id`
- `POST /api/orders`

### Admin (JWT)

- `POST /api/admin/login`
- `GET /api/stickers/admin/all`
- `POST /api/stickers`
- `PUT /api/stickers/:id`
- `DELETE /api/stickers/:id`
- `PATCH /api/stickers/:id/stock`
- `GET /api/orders`
- `PATCH /api/orders/:id/status`

## Deploy

### Backend (Render)

- Create a web service from `backend`
- Build command: `npm install`
- Start command: `npm start`
- Add backend `.env` variables in Render dashboard

### Frontend (Vercel)

- Import repo and set root to `frontend`
- Build command: `npm run build`
- Output dir: `dist`
- Set `VITE_API_BASE_URL` to deployed Render backend URL
