# 🧑‍💻 CopperCode – User Authentication App

A modern **Next.js 14 + TypeScript + MongoDB** project with **User Signup, Login, and Profile Management** functionality.  
It includes secure password handling, MongoDB integration, and animated UI using **Framer Motion**.

---

## 🚀 Features

- 🔐 User Signup (Name, Email, Password)
- 🔑 Secure Login using hashed passwords (bcrypt)
- 🧾 User Profile Page with Profile Picture Upload
- 💾 MongoDB Database (via Mongoose)
- ⚙️ API Routes with Next.js App Router
- 🎨 Beautiful UI with Tailwind CSS + Framer Motion

---

## 🏗️ Project Structure

```
my-app/
│
├── app/
│   ├── page.tsx               # Login Page
│   ├── signup/page.tsx        # Signup Page
│   ├── profile/page.tsx       # Profile Page (after login)
│   ├── api/
│   │   ├── user/route.ts      # Signup & Profile Update API
│   │   └── auth/
│   │       └── login/route.ts # Login API
│
├── lib/
│   └── mongodb.ts             # MongoDB Connection Utility
│
├── models/
│   └── User.ts                # User Mongoose Schema
│
├── public/uploads/            # Uploaded profile images
│
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

---

## ⚙️ Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Framer Motion  
- **Styling**: Tailwind CSS  
- **Backend**: Next.js API Routes  
- **Database**: MongoDB with Mongoose  
- **Security**: bcryptjs for password hashing  

---

## 🔧 Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/jayeshtupkar15/coppercode.git
cd coppercode
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Setup Environment Variables

Create a `.env.local` file in the root directory:

```bash
MONGODB_URI=your_mongodb_connection_string
```

Example (if using MongoDB Atlas):
```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/test
```

### 4️⃣ Run the Development Server

```bash
npm run dev
```

Visit **http://localhost:3000** 🚀

---

## 🧠 API Endpoints Overview

### 🔸 POST /api/user  
**Description:** Register a new user  
**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}
```
**Response:**
```json
{
  "message": "User created",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### 🔸 POST /api/auth/login  
**Description:** Authenticate user  
**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "123456"
}
```
**Response:**
```json
{
  "message": "Login successful",
  "user": { "name": "John Doe", "email": "john@example.com" }
}
```

### 🔸 PATCH /api/user  
**Description:** Upload profile picture  
**Form Data:**
- `email`: User's email  
- `file`: Image file  

---

## 📦 Deployment (Optional)

To deploy on **Vercel**:

```bash
vercel
```

Make sure to add your `MONGODB_URI` in Vercel → Project Settings → Environment Variables.

---

## 👨‍💻 Author

**Jayesh Tupkar**  
💼 GitHub: [@jayeshtupkar15](https://github.com/jayeshtupkar15)

---

## 🧾 License

This project is licensed under the **MIT License**.
