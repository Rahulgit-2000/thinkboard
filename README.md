📝 ThinkBoard — MERN Notes Application

ThinkBoard is a modern and minimal note-taking application built with the MERN stack.
It allows users to create, edit, view, and delete notes, with a clean UI and cloud-hosted API.

This project was built to strengthen MERN skills and learn full-stack deployment using Render + Vercel.

🚀 Live Demo

Frontend (Vercel): https://thinkboard-nine.vercel.app

Backend API (Render): https://thinkboard-2r0o.onrender.com/api/notes

🛠 Tech Stack
Frontend

React + Vite

TailwindCSS + DaisyUI

Axios

React Router

Backend

Node.js

Express.js

MongoDB Atlas

Mongoose

Express Rate-Limiter

CORS

Deployment

Vercel (Frontend)

Render (Backend)

MongoDB Atlas (Database)

📦 Local Setup
1️⃣ Clone the repository
git clone https://github.com/YOUR_USERNAME/thinkboard.git
cd thinkboard

🧩 Backend Setup
Navigate into backend
cd Backend
npm install

Create .env file
MONGO_URI=your_mongodb_atlas_url
PORT=5001

Start backend
npm start

🎨 Frontend Setup
Navigate into frontend
cd ../Frontend
npm install

Create .env file
VITE_API_URL=https://your-render-backend-url.com/api

Start frontend
npm run dev

✨ Features

📝 Create, update, and delete notes

⚡ Lightning-fast UI with Vite + React

☁ Connected to MongoDB Atlas

🔐 Rate-limited backend to prevent spam

🎨 Clean and modern UI built with Tailwind & DaisyUI

🌐 Fully deployed on cloud services

📚 Project Structure
ThinkBoard/
│
├── Backend/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── config/
│   └── server.js
│
└── Frontend/
    ├── src/
    ├── components/
    ├── pages/
    └── main.jsx

🌍 Deployment Architecture
┌──────────────┐     HTTPS     ┌─────────────┐
│   Frontend   │ ─────────────▶│   Backend   │
│   Vercel     │               │   Render    │
└──────────────┘               └─────────────┘
                               │
                               ▼
                        MongoDB Atlas

🎯 Purpose of This Project

Build confidence with the MERN stack

Understand environment variables management

Learn cloud deployment (Render + Vercel)

Practice complete CRUD operations

📄 License

This project is for educational purposes only.
You may use or modify it freely.
