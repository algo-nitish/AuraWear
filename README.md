# AuraWear — Full-Stack MERN E-Commerce Platform & Admin Panel

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?style=flat-square&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-Media_CDN-3448C5?style=flat-square&logo=cloudinary&logoColor=white)

**Live Links:**
- **Customer Storefront (Netlify):** **[https://aurawear-nitish.netlify.app](https://aurawear-nitish.netlify.app)**
- **Admin Dashboard (Netlify):** **[https://aurawear-admin-nitish.netlify.app](https://aurawear-admin-nitish.netlify.app)**
- **Backend REST API (Render):** **[https://aurawear-backend-0kkw.onrender.com/api/product/list](https://aurawear-backend-0kkw.onrender.com/api/product/list)**

---

## Preview

![AuraWear Live Storefront](docs/aurawear-preview.png)

---

## Architecture & Features

- **Customer Storefront (`frontend/`):**
  - Browse Latest Collection, Best Sellers, and multi-filter Catalog (Category, Sub-Category, Price Sort).
  - Real-time Shopping Cart, Size Selection, Order Checkout, and JWT Customer Authentication.
  - Day/Night theme support and responsive mobile-first design with Tailwind CSS v4.
- **Admin Panel (`admin/`):**
  - Protected Admin Login (`JWT` + `adminAuth` middleware).
  - Upload new products with multi-image **Cloudinary** storage, manage catalog inventory, and update customer order statuses.
- **Backend API (`backend/`):**
  - Modular Express 5 + Mongoose REST API connected to **MongoDB Atlas**.
  - AI semantic search embedding pipeline (`@xenova/transformers`) and secure `bcrypt` + `JWT` auth.

---

## Tech Stack

| Module | Technologies |
|---|---|
| **Frontend & Admin** | React 19, Vite, Tailwind CSS v4, React Router v7, Axios, React Toastify |
| **Backend** | Node.js, Express 5, MongoDB Atlas, Mongoose, JWT, bcrypt, Multer, Cloudinary |
| **Deployment** | Netlify (Frontend + Admin), Render (Backend API), MongoDB Atlas (Database) |

---

## Local Setup

```bash
# 1. Clone the repo
git clone https://github.com/algo-nitish/AuraWear.git
cd AuraWear

# 2. Start Backend (create backend/.env from backend/.env.example)
cd backend && npm install && npm run server

# 3. Start Customer Frontend
cd ../frontend && npm install && npm run dev

# 4. Start Admin Panel
cd ../admin && npm install && npm run dev
```

---

## Author

Built by **Nitish Chauhan** · [3D Portfolio](https://nitish-portfolio-rouge.vercel.app/) · [GitHub](https://github.com/algo-nitish)
