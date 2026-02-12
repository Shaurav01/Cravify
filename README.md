Cravify - Full Stack Food Delivery Application
A modern, responsive, and feature-rich food ordering platform built with the MERN stack.

## 🌟 Overview

**Cravify** is a complete food delivery ecosystem consisting of:

1.  **Frontend**: A sleek, user-friendly interface for customers to explore menus, customize orders, and pay securely.
2.  **Admin Panel**: A dedicated dashboard for restaurant owners to manage food items, categories, and track orders in real-time.
3.  **Backend API**: A robust Node/Express server handling authentication, database operations, and Stripe payment processing.

## ✨ Features

- 🔐 **User Authentication**: Secure login and signup with JWT (JSON Web Tokens).
- 🛒 **Shopping Cart**: Real-time cart updates and persistence.
- 💳 **Stripe Integration**: Fully functional and secure payment gateway.
- 📊 **Admin Dashboard**: Effortlessly add/remove food items and update order statuses.
- 📱 **Responsive Design**: Optimized for desktops, tablets, and smartphones.
- 📍 **Order Tracking**: Keep users updated on their delivery status.
- 🖼️ **Image Uploads**: Admin can upload food images directly to the server.

## 🛠️ Tech Stack

- **Frontend**: React.js, Tailwind CSS, Vite
- **Admin**: React.js, Axios, React Toastify
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Atlas)
- **Authentication**: JWT, Bcrypt
- **Payments**: Stripe API

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account
- [Stripe](https://stripe.com/) account for API keys

### Installation & Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/YOUR_USERNAME/Cravify.git
   cd Cravify
   ```

2. **Backend Setup**

   ```bash
   cd backend
   npm install
   # Create a .env file and add your credentials (see below)
   npm run server
   ```

3. **Frontend Setup**

   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

4. **Admin Setup**
   ```bash
   cd ../admin
   npm install
   npm run dev
   ```

---

## 🔑 Environment Variables

Create a `.env` file in the `backend` directory and add the following:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=your_stripe_secret_key
```

---

## 📁 Folder Structure

```text
Cravify/
├── admin/          # React Admin Dashboard
├── backend/        # Node.js Express Server
├── frontend/       # React User Application
├── .gitignore      # Root Git ignore
└── README.md       # Project documentation
```

