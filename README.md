ThinkBoard – MERN Notes App

A clean, beginner-friendly MERN stack notes application featuring CRUD operations, a modern UI, and full cloud deployment.

🚀 Features

Full CRUD functionality (Create, Read, Update, Delete)

Rate-limited backend to prevent spam

TailwindCSS + DaisyUI modern UI

Frontend deployed on Vercel

Backend API deployed on Render

Database hosted on MongoDB Atlas

API protected with CORS

Fully responsive design

📁 Project Structure 

Backend contains:

Controllers

Routes

Models

Middleware

Config

server.js (entry file)

Frontend contains:

Components

Pages

main.jsx (entry file)

Tailwind + Vite configuration files

🌍 Deployment Overview 

Frontend: Hosted on Vercel

Backend: Hosted on Render

Database: MongoDB Atlas

Communication: Frontend sends HTTPS requests → Backend API → MongoDB database

🛠️ Local Setup Instructions
1. Clone the Repository
git clone https://github.com/YOUR_USERNAME/thinkboard.git
cd thinkboard

2. Backend Setup
cd Backend
npm install


Create a .env file:

MONGO_URI=your_mongo_connection_string
PORT=5001


Start backend:

npm start

3. Frontend Setup
cd ../Frontend
npm install


Create a .env file:

VITE_API_URL=http://localhost:5001/api


Run frontend:

npm run dev

🎯 Purpose of This Project

ThinkBoard was built to:

Strengthen MERN stack skills

Practice full-stack CRUD applications

Learn deployment workflow for real-world apps

Understand CORS, APIs, rate-limiting & environment variables

🔗 Live Demo

Frontend (Vercel):
https://thinkboard-nine.vercel.app/

Backend API (Render):
https://thinkboard-2r0o.onrender.com/api/notes
