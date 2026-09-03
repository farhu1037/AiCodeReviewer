# 🤖 AI Code Reviewer

An intelligent, full-stack automated code review platform built with **Nuxt 4**, **Vue 3**, **Express.js**, **MongoDB**, and **Google Gemini AI**.  
It provides instant code quality feedback, security vulnerability analysis, performance optimizations, and issue breakdown with interactive code comparison and metric visualization.

---

## ✨ Features

- ⚡ **AI-Powered Code Audits**: Instant multi-dimensional analysis (Quality Score, Security Vulnerabilities, Performance, Maintainability, Suggestions).
- 🔒 **Secure Authentication**: Access token & HTTP-only Refresh Token rotation with JWT session management.
- 🛡️ **Route Protection**: Client & server Nuxt middleware guarding protected pages (`/dashboard`, `/new-review`, `/history`, `/review/:id`).
- 📊 **Metrics Dashboard**: Overview of total reviews, average quality score, total issues found, and critical severity count.
- 📜 **Review History**: Browse, inspect, copy code, and manage previous reviews.
- 💻 **Monaco Code Editor**: Code editor integration supporting syntax highlighting across multiple languages.
- 🔐 **Hardened Backend Security**: Protected with `Helmet` security headers, strict rate limiters, payload size restrictions, and input validation.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Nuxt 4](https://nuxt.com/) / [Vue 3](https://vuejs.org/)
- **State Management**: [Pinia](https://pinia.vuejs.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Code Editor**: Monaco Editor (`monaco-editor-vue3`)
- **Icons**: Lucide Icons (`@lucide/vue`)
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ORM
- **AI Engine**: Google Gemini AI SDK (`@google/genai`)
- **Security & Middleware**: Helmet, Express Rate Limit, Cookie Parser, bcryptjs, JSON Web Tokens (JWT)

---

## 📁 Project Structure

```text
AICodeReviewer/
├── Backend/
│   ├── src/
│   │   ├── config/         # DB & Environment Configuration
│   │   ├── controllers/    # Auth & Review Logic
│   │   ├── middlewares/    # Authentication & Rate-Limiting
│   │   ├── models/         # User, Session & Review Schema
│   │   ├── routes/         # API Route Handlers
│   │   ├── services/       # AI Generation & Gemini Integration
│   │   └── app.js          # Express Application Setup
│   ├── server.js           # Server Entry Point
│   └── package.json
│
└── Frontend/
    ├── app/
    │   ├── assets/         # Main CSS & Styles
    │   ├── components/     # UI Components (Editor, Metrics, Forms)
    │   ├── composables/    # Reusable Logic (useAuth, useReview)
    │   ├── layouts/        # Dashboard & Auth Layouts
    │   ├── middleware/     # Route Guards (auth.ts)
    │   ├── pages/          # Nuxt Pages (Dashboard, Review, Auth)
    │   ├── plugins/        # Client Auth Initialization
    │   ├── services/       # Axios API Service Layer
    │   └──  stores/         # Pinia Stores (auth, review)
    ├── nuxt.config.ts      # Nuxt Configuration & SEO Head Metadata
    └── package.json 
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js**: `v18.x` or higher
- **npm** or **yarn**
- **MongoDB**: Local instance or MongoDB Atlas connection string
- **Gemini API Key**: From [Google AI Studio](https://aistudio.google.com/)

---

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd Backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `Backend` directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/ai-code-reviewer
   JWT_SECRET=your_super_secret_jwt_key
   GEMINI_API_KEY=your_gemini_api_key
   CLIENT_URL=http://localhost:3000
   ```

4. Start the backend development server:
   ```bash
   npm run dev
   ```
   The backend server will run at `http://localhost:5000`.

---

### 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd Frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Nuxt 4 development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

---

## 📡 API Reference

### Authentication (`/api/auth`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Log in and receive access token & refresh cookie |
| `GET` | `/api/auth/refresh` | Rotate and issue new access token via HTTP-only cookie |
| `GET` | `/api/auth/user` | Fetch currently authenticated user profile |
| `GET` | `/api/auth/logout` | Revoke session and clear refresh token cookie |

### Code Reviews (`/api/review`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/review` | Submit code snippet for AI review |
| `GET` | `/api/review` | Retrieve all past code reviews for user |
| `GET` | `/api/review/:id` | Fetch specific review details by ID |
| `DELETE` | `/api/review/:id` | Delete a code review |

---

## 🛡️ Security Features

- **HTTP-Only Cookies**: Refresh tokens are stored strictly in `httpOnly`, `sameSite` cookies to prevent XSS theft.
- **Helmet Headers**: Protected against clickjacking, MIME sniffing, and cross-site scripting attacks.
- **Rate Limiting**: Auth endpoints are rate-limited to 20 attempts per 15 minutes to prevent brute-force attacks.
- **Payload Limits**: Requests are capped at `2mb` to avoid memory buffer exhaustion / DoS attacks.

---

## 📄 License

This project is licensed under the **ISC License**.
