# 🚀 AI Career Assistant

A full-stack AI-powered career assistant that analyzes your resume against job descriptions, extracts and compares skills using Google Gemini AI, generates interview preparation questions, and provides actionable career improvement suggestions.

## ✨ Features

- **🔐 User Authentication** — JWT-based register/login with secure password hashing
- **📄 Resume Upload** — Upload PDF resumes with text extraction
- **🤖 AI Skill Extraction** — Uses Gemini AI to extract skills from resumes & job descriptions
- **📊 Skill Comparison** — Visual match percentage with matching/missing skill breakdown
- **🎯 Interview Prep** — AI-generated interview questions categorized by type and difficulty
- **💡 Career Suggestions** — Personalized improvement plans based on gap analysis
- **📈 Dashboard** — View, manage, and compare all your analysis reports

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Backend | Node.js + Express |
| Database | MongoDB Atlas |
| AI | Google Gemini 2.0 Flash |
| Auth | JWT + bcryptjs |
| PDF | pdf-parse |
| HTTP | Axios |

## 📁 Project Structure

```
AI carrier assistant/
├── client/                    # React Frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── MatchCircle.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Analyze.jsx
│   │   │   └── ReportDetail.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   └── package.json
│
├── server/                    # Node.js Backend
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── analyzeController.js
│   │   └── reportController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Report.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── analyze.js
│   │   └── reports.js
│   ├── services/
│   │   ├── geminiService.js
│   │   └── pdfService.js
│   ├── uploads/
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Google Gemini API key

### 1. Configure Environment Variables

Edit `server/.env`:

```env
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/ai-career-assistant
JWT_SECRET=your_super_secret_key
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
```

### 2. Start the Backend

```bash
cd server
npm install
npm run dev
```

### 3. Start the Frontend

```bash
cd client
npm install
npm run dev
```

### 4. Open the App

Navigate to `http://localhost:5173` in your browser.

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user profile |

### Analysis
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/analyze` | Upload resume + job description for AI analysis |

### Reports
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reports` | Get all reports for current user |
| GET | `/api/reports/:id` | Get single report details |
| DELETE | `/api/reports/:id` | Delete a report |

## 🔑 How to Get API Keys

### MongoDB Atlas
1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Create a database user
4. Get your connection string

### Google Gemini API
1. Go to [ai.google.dev](https://ai.google.dev/)
2. Create an API key
3. Paste it in your `.env` file
