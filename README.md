# PasteUp 🎨

**Production-ready MERN sticker e-commerce platform** for students & sticker enthusiasts. Premium tier support, WhatsApp ordering, UPI/COD payment, and full admin CMS.

**Live Features**: 35+ stickers catalog, premium collection, real-time cart, order tracking, admin dashboard, image uploads, WhatsApp integration.

---

## 🎯 Tech Stack

| Layer | Tech |
|-------|------|
| **Frontend** | React 18, React Router v6, Axios, CSS Grid, Responsive Design |
| **Backend** | Node.js 18+, Express.js, JWT Authentication, Multer file uploads |
| **Database** | MongoDB 5.0+, Mongoose ODM |
| **Design** | Fredoka One (headings), Nunito (body); Dark theme (gradient bg) |
| **Hosting** | Render (backend), Vercel (frontend), MongoDB Atlas (database), Cloudinary (images) |

---

## 📁 Project Structure

```
StickerKlub/
├── backend/                          # Express API + MongoDB
│   ├── models/                      # Sticker, Order schemas
│   ├── routes/                      # API endpoints
│   ├── middleware/                  # JWT auth, error handling
│   ├── uploads/                     # Sticker images (local)
│   └── server.js                    # Entry point
├── frontend/                         # React SPA
│   ├── src/
│   │   ├── pages/                  # Home, Shop, Premium, ProductDetail, Checkout, Admin
│   │   ├── components/             # Navbar, StickerCard, PremiumCard, CartDrawer, etc.
│   │   ├── context/                # CartContext (global state)
│   │   ├── utils/                  # WhatsApp integration, API client
│   │   ├── styles.css              # PasteUp design system
│   │   └── App.jsx                 # Router setup
│   └── index.html                  # Vite entry
└── README.md                        # This file
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- **Node.js** 18+ and npm 9+
- **MongoDB Community**
  ```bash
  # Windows: Download from https://www.mongodb.com/try/download/community
  # Start MongoDB service: mongod --install (as admin)
  # Or run mongod manually: mongod --dbpath "C:\path\to\data"
  ```

### 1️⃣ Backend Setup

```bash
cd backend
npm install
```

**Create `.env` file:**
```env
MONGO_URI=mongodb://127.0.0.1:27017/stickerdrop
JWT_SECRET=your_secure_secret_key_change_this
ADMIN_USERNAME=pasteup_admin
ADMIN_PASSWORD=YourStrongPassword@123
PORT=5000
WHATSAPP_NUMBER=91XXXXXXXXXX
FRONTEND_URL=http://localhost:3000
```

**Start backend:**
```bash
npm run dev
```
✅ Backend running at `http://localhost:5000`

### 2️⃣ Frontend Setup

```bash
cd frontend
npm install
```

**Create `.env` file:**
```env
VITE_API_BASE_URL=http://localhost:5000
VITE_WHATSAPP_NUMBER=91XXXXXXXXXX
```

**Start frontend:**
```bash
npm run dev
```
✅ Frontend running at `http://localhost:3000`

### 3️⃣ OR Run Both Concurrently (Recommended)

```bash
# From root directory
npm install
npm run dev
```
Runs backend + frontend in parallel via `concurrently`

---

## 🎨 Features

### 🛍️ Customer Features
| Feature | Details |
|---------|---------|
| **Browse Stickers** | 5-column grid (desktop), 2-column (mobile), filter by category |
| **Premium Collection** | Exclusive premium stickers with gold badge & shimmer effect |
| **Product Details** | Full image, description, stock, premium note, price in ₹ |
| **Shopping Cart** | Real-time cart, qty adjustment, premium item badges |
| **Order Checkout** | Two methods: <br>1. **WhatsApp**: Prefilled cart + UPI/COD selection <br>2. **Online Form**: Name, phone, address, payment method |
| **Order Confirmation** | Order ID (SD-XXXXX format), status tracking |
| **WhatsApp Link** | Direct chat button in navbar, cart, product page |

### 👨‍💼 Admin Features
| Feature | Details |
|---------|---------|
| **Login** | JWT auth (default: pasteup_admin / YourStrongPassword@123) |
| **Dashboard** | Stats: Total stickers, Premium count, Orders, Pending orders |
| **Sticker Management** | Add/Edit/Delete with: name, price, stock, category, image upload, premium toggle, premium note |
| **Order Management** | View all orders, update status (Pending→Confirmed→Packed→Delivered) |
| **Image Upload** | Multer integration, local `/uploads` storage |
| **Stock Management** | Auto-decrement on order, rollback on failure |

### 🎯 Design System
- **Color Palette**: 
  - Background: `linear-gradient(160deg, #0D0B1F 0%, #1A0A2E 100%)` (dark navy-purple)
  - Primary Yellow: `#FFE600`
  - Hot Pink: `#FF2D78`
  - Premium Gold: `#FFD700` with `#FFA500` accent
- **Typography**: Fredoka One (headings), Nunito (body)
- **Animations**: 
  - Float stickers: 3s ease-in-out
  - Premium shimmer: 1.3s sweep gold
  - Marquee scroll: 20s infinite
  - Cart flash: 0.5s pink→yellow→pink
- **Responsive**: 900px breakpoint for desktop/mobile layouts

---

## 📊 Database Schema

### Sticker Collection
```javascript
{
  name: String,                    // E.g., "Anime Dream"
  description: String,             // Product description
  price: Number,                   // In rupees (₹)
  category: String,                // Enum: [Anime, Motivational, Nature, Tech, Kawaii, Gaming, Aesthetic, Other]
  image: String,                   // File path: "uploads/uuid.jpg"
  stock: Number,                   // Available quantity
  tag: String,                     // Optional: "hot", "new", "low"
  isPremium: Boolean,              // NEW: Tier indicator
  premiumNote: String,             // NEW: E.g., "Limited edition metallic"
  isAvailable: Boolean,            // Availability flag
  createdAt: Date,                 // Auto timestamp
  updatedAt: Date
}
```

### Order Collection
```javascript
{
  orderId: String,                 // Generated: SD-XXXXX (e.g., SD-12345)
  customerName: String,
  phone: String,
  address: String,
  items: [
    {
      sticker: ObjectId,           // Foreign key to Sticker
      name: String,
      price: Number,
      quantity: Number,
      image: String,
      isPremium: Boolean,          // NEW: Track premium orders
      premiumNote: String
    }
  ],
  totalAmount: Number,
  paymentMethod: String,           // "UPI" or "COD"
  orderMethod: String,             // "WhatsApp" or "Online"
  status: String,                  // "Pending" | "Confirmed" | "Packed" | "Delivered"
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔌 API Routes

### Public Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/api/stickers` | List all regular stickers (with ?cat, ?tag, ?premium filters) |
| `GET` | `/api/stickers/premium` | List only premium stickers (isPremium=true) |
| `GET` | `/api/stickers/:id` | Get single sticker details |
| `POST` | `/api/orders` | Create new order (stock deduction, rollback on fail) |
| `GET` | `/api/health` | Health check |

### Admin Endpoints (Protected by JWT)

| Method | Route | Description |
|--------|-------|-------------|
| `POST` | `/api/admin/login` | Login (returns JWT token) |
| `GET` | `/api/stickers/admin/all` | List all stickers (incl. premium) |
| `POST` | `/api/stickers` | Create new sticker (multipart form) |
| `PUT` | `/api/stickers/:id` | Update sticker details |
| `DELETE` | `/api/stickers/:id` | Delete sticker |
| `PATCH` | `/api/stickers/:id/stock` | Update stock quantity |
| `GET` | `/api/orders` | List all orders |
| `PATCH` | `/api/orders/:id/status` | Update order status |

### Sample API Calls

**Login:**
```bash
curl -X POST http://localhost:5000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"username":"pasteup_admin","password":"YourStrongPassword@123"}'
```

**Create Sticker (with image):**
```bash
curl -X POST http://localhost:5000/api/stickers \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "name=Anime Dream" \
  -F "description=Cool anime sticker" \
  -F "price=50" \
  -F "stock=100" \
  -F "category=Anime" \
  -F "isPremium=true" \
  -F "premiumNote=Limited metallic edition" \
  -F "image=@/path/to/image.jpg"
```

**Create Order:**
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "John Doe",
    "phone": "9876543210",
    "address": "123 Main St, Pune",
    "items": [
      {"stickerId": "507f1f77bcf86cd799439011", "quantity": 2}
    ],
    "paymentMethod": "UPI",
    "orderMethod": "WhatsApp"
  }'
```

---

## 🛠️ Local Testing

### Test Admin Login
```
Username: pasteup_admin
Password: YourStrongPassword@123
```

### Test Sticker Creation
1. Login to `/admin`
2. Click "Add Sticker"
3. Upload image, fill details, check "Premium" if needed
4. Save

### Test Orders
1. Browse `/shop` or `/premium`
2. Add to cart
3. Click "WhatsApp" (opens chat with prefilled cart) OR "Checkout" (online form)
4. View order at `/admin` → Order Manager

---

## 📦 Deployment

### Environment Setup for Production

#### MongoDB Atlas (Cloud Database)
1. Go to [mongodb.com/cloud](https://www.mongodb.com/cloud/atlas)
2. Create free cluster (M0 Shared)
3. Click "Connect" → Copy connection string
4. Add your IP to IP Whitelist
5. Update backend `.env`:
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/pasteup?retryWrites=true&w=majority
   ```

#### Cloudinary (Image Storage)
1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Get API Key & Secret from Dashboard
3. Update backend `.env`:
   ```env
   CLOUDINARY_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```
4. Update [backend/server.js] to use Cloudinary instead of Multer (optional)

### Backend Deployment (Render)

1. Push code to GitHub
2. Go to [render.com](https://render.com)
3. Click "New +" → "Web Service"
4. Connect GitHub repo
5. Configure:
   - **Name**: pasteup-backend
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Add all `.env` variables (MongoDB URI, JWT Secret, etc.)
6. Deploy → Get live backend URL (e.g., `https://pasteup-backend.onrender.com`)

### Frontend Deployment (Vercel)

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New" → "Project"
3. Import GitHub repo
4. Configure:
   - **Framework**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Environment Variables**:
     ```
     VITE_API_BASE_URL=https://pasteup-backend.onrender.com
     VITE_WHATSAPP_NUMBER=91XXXXXXXXXX
     ```
5. Deploy → Get live frontend URL (e.g., `https://pasteup.vercel.app`)

### Update Backend After Frontend Deployment

Update backend `.env`:
```env
FRONTEND_URL=https://pasteup.vercel.app
```
Re-deploy backend on Render

---

## 🔐 Security Checklist (Before Production)

- [ ] Change `JWT_SECRET` to strong random string (min 32 chars)
- [ ] Change admin password to strong credentials
- [ ] Use environment variables for all secrets (no hardcoding)
- [ ] Enable MongoDB IP whitelist (allow only Render IP)
- [ ] Set CORS to allow only your frontend domain
- [ ] Use HTTPS (automatic on Render/Vercel)
- [ ] Rate limit API endpoints (optional: express-rate-limit)
- [ ] Validate all user inputs on backend
- [ ] Keep dependencies updated: `npm audit fix`

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **MongoDB connection refused** | Check if `mongod` is running; use IPv4 `127.0.0.1` not `localhost` on Windows |
| **CORS errors** | Verify `FRONTEND_URL` in backend `.env` matches frontend domain |
| **Image upload fails** | Check `/uploads` folder permissions; ensure Multer config correct |
| **Cart persists wrong items** | Clear browser localStorage: Dev Tools → Application → Local Storage → Clear All |
| **Admin login fails** | Verify credentials in `.env`; check JWT_SECRET not changed after token generation |
| **WhatsApp link broken** | Check `VITE_WHATSAPP_NUMBER` format: `91XXXXXXXXXX` (country code + number) |

---

## 📝 Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start backend + frontend concurrently (root) |
| `npm start` | Production backend start |
| `npm run build` | Frontend production build |
| `npm test` | Run tests (if configured) |
| `npm audit fix` | Fix security vulnerabilities |

---

## 📄 License

MIT License - Feel free to fork and modify!

---

## 👨‍💻 Support

For issues or questions:
1. Check troubleshooting section above
2. Review API routes and test with curl/Postman
3. Check browser console for frontend errors
4. Check backend logs: `npm run dev` output
5. Verify MongoDB connection: `mongosh "mongodb://127.0.0.1:27017/stickerdrop"`

**Version**: 2.0 (PasteUp Upgrade - Premium Tier Support)  
**Last Updated**: March 2026
