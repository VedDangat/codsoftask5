# OFOWEN - Premium Footwear E-Commerce Platform

![OFOWEN Logo/Banner]

**Tagline:** "Walk Beyond Limits."

OFOWEN is a modern, full-stack e-commerce web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js). It provides customers with a premium, seamless shopping experience to browse, search, filter, purchase, and review premium footwear online. 

## Features

*   **Customer Journey:** Browse products, search and filter (by category, price, popularity), view detailed product pages with image galleries, read and write reviews.
*   **Cart & Wishlist:** Manage shopping cart with quantity updates, apply discount coupons, and maintain a personal wishlist.
*   **Secure Authentication:** JWT-based user registration, login, and profile management.
*   **Checkout & Payments:** Seamless checkout process with shipping address management and secure online payments via Razorpay (or COD).
*   **Order Tracking:** Customers can view their order history and track order status (Processing, Shipped, Delivered).
*   **Admin Dashboard:** Complete inventory and sales management. Admins can view overall stats, manage products (add, edit, delete), manage orders (update status), and view registered users.
*   **Modern UI/UX:** Responsive design, pastel gradients, glassmorphism, floating cards, and smooth animations using Tailwind CSS and Framer Motion.

## Technology Stack

*   **Frontend:** React.js, Vite, Tailwind CSS, Redux Toolkit, React Router DOM, Framer Motion, Axios, React Toastify, Lucide React.
*   **Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT (JSON Web Tokens), Bcryptjs, Multer (file uploads).
*   **Cloud Services:** Cloudinary (image hosting), Razorpay/Stripe (payment gateways).

## Getting Started

### Prerequisites
*   Node.js (v16+)
*   MongoDB Atlas Account (or local MongoDB)
*   Cloudinary Account (for image uploads)
*   Razorpay Account (for online payments)

### Installation

1.  **Clone the repository**
2.  **Install Backend Dependencies**
    ```bash
    cd server
    npm install
    ```
3.  **Install Frontend Dependencies**
    ```bash
    cd ../client
    npm install
    ```
4.  **Environment Variables**
    Create a `.env` file in the `server` directory and add your credentials (refer to `server/.env` template):
    ```env
    PORT=5000
    MONGO_URI=your_mongodb_uri
    JWT_SECRET=your_jwt_secret
    CLOUDINARY_CLOUD_NAME=your_cloud_name
    CLOUDINARY_API_KEY=your_api_key
    CLOUDINARY_API_SECRET=your_api_secret
    RAZORPAY_KEY_ID=your_razorpay_key
    RAZORPAY_SECRET=your_razorpay_secret
    ```
5.  **Run the Application**
    *   Start Backend: `cd server && npm run dev`
    *   Start Frontend: `cd client && npm run dev`

## API Endpoints Overview

*   **Auth:** `/api/auth/register`, `/api/auth/login`, `/api/auth/me`, `/api/auth/wishlist`
*   **Products:** `GET /api/products`, `GET /api/products/:id`, `POST /api/products/:id/review`
*   **Cart:** `GET /api/cart`, `POST /api/cart`, `PUT /api/cart/:itemId`, `DELETE /api/cart/:itemId`
*   **Orders:** `POST /api/orders`, `GET /api/orders/myorders`, `GET /api/orders/:id`
*   **Admin:** Protected routes for managing products, orders, and users.

## Design Philosophy
The UI follows a "Modern, premium, minimalistic, conversion-focused" approach. The primary colors include a deep purple (`#2D1B69`) and lavender/peach gradients to evoke a premium feel, distinguishing it from standard e-commerce templates.

---
*Built as a Full-Stack MERN Project.*
