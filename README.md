# Muhammed Anas K.T — Full Stack MERN Portfolio

Editorial obsidian-and-crimson full-stack portfolio built with **React + Vite + Framer Motion** (`frontend/`) and **Express + MongoDB** (`backend/`), complete with a dynamic **Admin Panel** (`/admin`).

## Folder Structure

```text
Anas-portfolio/
├── .gitignore
├── vercel.json               # Root Vercel config (builds frontend/ + SPA rewrites)
├── README.md
├── frontend/
│   ├── vercel.json           # Frontend Vercel SPA routing config
│   ├── .env.example
│   ├── public/               # Images & Resume PDF
│   └── src/
│       ├── ProfileContext.jsx
│       ├── components/       # Hero, About, Skills, Projects, Experience, Contact, Admin UI
│       ├── page/Portfolio.jsx
│       └── utils/
└── backend/
    ├── vercel.json           # Backend Vercel Serverless Express config
    ├── .env.example
    ├── app.js                # Express app (local + Vercel serverless export)
    ├── controller/
    ├── model/
    └── public/images/
```

## Local Development

### 1. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### 2. Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Deploying to GitHub & Vercel

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Configure portfolio for GitHub and Vercel"
   git remote add origin https://github.com/anasmuhammed-2k25/<your-repo-name>.git
   git branch -M main
   git push -u origin main
   ```
2. **Deploy Backend on Vercel (Optional for Dynamic DB/Admin)**:
   - Import the repo in Vercel and set **Root Directory** to `backend`.
   - Add Environment Variables: `MONGO_URI` (MongoDB Atlas connection string) and optionally `BRIA_API_TOKEN`.
3. **Deploy Frontend on Vercel**:
   - Import the repo in Vercel (either keep root directory `.` using root `vercel.json`, or set **Root Directory** to `frontend`).
   - Add Environment Variable: `VITE_API_URL` pointing to your deployed backend Vercel URL.
