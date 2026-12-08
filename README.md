# AI Chatbot (MERN + Gemini)

## Setup

### Backend
cd backend
npm install
# .env me GEMINI_API_KEY, JWT_SECRET aur MONGO_URI daalo
npm run dev

### Frontend (naya terminal)
cd frontend
npm install
npm run dev

Browser: http://localhost:5173

## Zaroori
- Gemini key: https://aistudio.google.com
- JWT_SECRET: node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
- GEMINI_MODEL: AI Studio me jo free model dikhe uska naam daalo
- Render deploy: backend env variables dashboard me daalo, frontend/.env me VITE_API_URL backend URL + /api karo
- .env ko kabhi git/chat me share mat karo
