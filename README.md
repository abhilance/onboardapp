# User Onboarding Flow

A full-stack web application that takes a new user through signup → payment → onboarding → welcome dashboard.

## Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React 18 + Vite                   |
| Backend    | Node.js + Express                 |
| Database   | MongoDB (via Mongoose)            |
| Auth       | JWT stored in HttpOnly cookies    |
| Passwords  | bcryptjs (hashed, never plaintext)|

---

## Project Structure

```
onboarding-app/
├── backend/
│   ├── middleware/auth.js      # JWT verification middleware
│   ├── models/User.js          # Mongoose User schema
│   ├── routes/auth.js          # /api/auth/* (signup, login, logout, me)
│   ├── routes/user.js          # /api/user/* (pay, onboarding)
│   ├── server.js               # Express entry point
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── context/AuthContext.jsx     # Global auth state
    │   ├── components/ProtectedRoute.jsx
    │   ├── pages/
    │   │   ├── Signup.jsx
    │   │   ├── Login.jsx
    │   │   ├── Payment.jsx
    │   │   ├── Onboarding.jsx
    │   │   └── Dashboard.jsx
    │   ├── api.js              # Axios instance
    │   ├── App.jsx             # Routes
    │   └── index.css
    ├── .env.example
    └── package.json
```

---

## Prerequisites

- Node.js v18+
- MongoDB running locally OR a MongoDB Atlas connection string

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd onboarding-app
```

### 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env and fill in your values
```

### 3. Frontend setup

```bash
cd ../frontend
npm install
cp .env.example .env
# Edit .env if your backend runs on a different port
```

---

## Environment Variables

### `backend/.env`

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/onboarding_app
JWT_SECRET=replace_this_with_a_long_random_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### `frontend/.env`

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Running the Project

Open **two terminal windows**:

**Terminal 1 — Backend**
```bash
cd backend
npm start
# Server starts on http://localhost:5000
```

**Terminal 2 — Frontend**
```bash
cd frontend
npm run dev
# App starts on http://localhost:5173
```

Open `http://localhost:5173` in your browser.

---

## User Flow

1. **Sign Up** → `/signup` — Create account with name, email, password
2. **Payment** → `/payment` — Click "Pay ₹4,999" (simulated, no real money)
3. **Onboarding** → `/onboarding` — Fill college, graduation year, career goal
4. **Dashboard** → `/dashboard` — View your profile and submitted data

---

## Protected Route Logic

| Route         | Rule                                          |
|---------------|-----------------------------------------------|
| `/payment`    | Must be logged in. Skipped if already paid.   |
| `/onboarding` | Must be logged in + paid.                     |
| `/dashboard`  | Must be logged in + paid + onboarding done.   |
| `/login`      | Redirects to correct step if already logged in|

---

## Security Features

- Passwords hashed with **bcryptjs** (salt rounds: 10)
- JWT stored in **HttpOnly cookie** (not accessible from JS)
- Duplicate email registration prevented
- All form inputs validated server-side via `express-validator`
- Each user only sees their own data (user ID from JWT)
- Payment can't be bypassed — server checks `hasPaid` before onboarding

---

## API Endpoints

```
POST   /api/auth/signup       Register new user
POST   /api/auth/login        Log in
POST   /api/auth/logout       Clear cookie
GET    /api/auth/me           Get current user (requires auth)

POST   /api/user/pay          Mark user as paid (requires auth)
POST   /api/user/onboarding   Save onboarding answers (requires auth + paid)
```

---

## What's NOT included (by design)

- No real payment gateway (Stripe, Razorpay, etc.)
- No fancy CSS animations
- No email verification
