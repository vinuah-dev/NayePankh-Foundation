# 🌱 NayePankh AI Impact Hub

A **Firebase-first** NGO management platform for **NayePankh Foundation** — volunteers, events, campaigns and AI tools in one place. Built to give changemakers *new wings*.

> Migrated from MERN + JWT → **Firebase Auth + Firestore + Gemini AI**. No MongoDB, no Mongoose, no JWT, no bcrypt.

---

## ✨ Features

- **Firebase Authentication** — Email/Password + Google Sign-In
- **Role-based access** — Admin & Volunteer, enforced by protected routes + Firestore rules
- **Firestore database** — users, events, campaigns, registrations, contacts
- **Volunteer portal** — profile, event registration, hours, badges, printable certificates
- **Admin console** — volunteer approval, event/campaign CRUD, analytics, AI tools
- **6 Gemini AI features** — chat assistant, role recommender, FAQ, campaign content, email writer, event-description generator
- **Polished UI** — React + Vite + Tailwind + Framer Motion, dark mode, responsive

---

## 🧱 Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion, React Router |
| Auth | Firebase Authentication (Email/Password + Google) |
| Database | Cloud Firestore |
| AI Backend | Node.js + Express (only for Gemini), Firebase Admin SDK |
| AI | Google Gemini (`gemini-1.5-flash`) |
| Hosting | Frontend → **Vercel** · AI backend → **Firebase Functions** / Render · DB → **Firestore** |

---

## 📁 Folder Structure

```
nayepankh-ai-impact-hub/
├── client/                  # React + Vite frontend (talks directly to Firebase)
│   ├── src/
│   │   ├── firebase/config.js      # Firebase Web SDK init (Auth + Firestore)
│   │   ├── services/               # Firestore CRUD + Auth + AI service layer
│   │   ├── context/                # AuthContext (Firebase), ThemeContext
│   │   ├── components/             # UI + GoogleButton + ProtectedRoute + AIChatWidget
│   │   ├── layouts/                # Public + Dashboard layouts
│   │   └── pages/                  # public / auth / volunteer / admin
│   ├── vercel.json                 # SPA rewrites for Vercel
│   └── .env.example
├── server/                  # Express AI backend (Gemini) + Firebase Admin SDK
│   ├── app.js / index.js / functions.js
│   ├── middleware/                 # verifyToken (Firebase), requireAdmin, errors
│   ├── controllers/aiController.js
│   ├── routes/aiRoutes.js
│   ├── utils/gemini.js
│   ├── scripts/seed.js, setAdmin.js
│   └── .env.example
├── firebase.json            # Firestore + Functions config
├── firestore.rules          # Security rules (role-based)
├── firestore.indexes.json
└── ARCHITECTURE.md          # Diagrams, Firestore structure, API flows
```

---

## 🚀 Setup

### 0. Prerequisites
- Node.js 20+
- A Firebase project ([console.firebase.google.com](https://console.firebase.google.com))
- A Gemini API key ([aistudio.google.com](https://aistudio.google.com/app/apikey))

### 1. Create the Firebase project
1. **Authentication → Sign-in method →** enable **Email/Password** and **Google**.
2. **Firestore Database →** Create database (start in production mode; rules below are deployed in step 5).
3. **Project settings → General → Your apps →** add a **Web app**, copy the config object.
4. **Project settings → Service accounts → Generate new private key** (used by the AI backend).

### 2. Frontend
```bash
cd client
cp .env.example .env        # fill with your Firebase Web config
npm install
npm run dev                 # http://localhost:5173
```

`client/.env`:
```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_AI_API_URL=http://localhost:5000
```

### 3. AI backend
```bash
cd server
cp .env.example .env        # fill Gemini key + service account
npm install
npm run dev                 # http://localhost:5000
```

`server/.env`:
```
PORT=5000
CLIENT_URL=http://localhost:5173
GEMINI_API_KEY=...
FIREBASE_PROJECT_ID=...
FIREBASE_CLIENT_EMAIL=...
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

### 4. Seed demo data (admin + events + campaigns)
```bash
cd server
npm run seed
# Demo admin → admin@nayepankh.org / admin123
```
Promote any other user to admin later:
```bash
npm run set-admin someone@email.com
```

### 5. Deploy Firestore rules
```bash
npm i -g firebase-tools
firebase login
firebase use your-firebase-project-id     # or edit .firebaserc
firebase deploy --only firestore:rules
```

---

## ☁️ Deployment

### Frontend → Vercel
1. Import the repo in Vercel, set **Root Directory = `client`**.
2. Build command `npm run build`, output `dist` (auto-detected).
3. Add the `VITE_*` env vars (point `VITE_AI_API_URL` at your deployed backend).
4. `vercel.json` already handles SPA routing.

### AI backend → Firebase Functions (recommended)
```bash
firebase deploy --only functions
# URL: https://us-central1-<project>.cloudfunctions.net/api
# Put that (without /api) in VITE_AI_API_URL on Vercel
```
Set the function's env (Gemini key etc.) via Functions config or a `.env` in `server/`.

> Alternatively deploy `server/` to **Render/Railway** as a normal Node service (`npm start`).

### Database → Firestore
Already live once rules are deployed. No servers to manage.

---

## 🔐 Auth & Roles

- **Firebase Auth** issues and verifies tokens (this fully replaces JWT/bcrypt).
- A `users/{uid}` Firestore doc stores `role` (`volunteer` | `admin`) and `status`.
- Admin is also set as a **custom claim** (`{ admin: true }`) so the AI backend can authorise admin-only endpoints via the Admin SDK.
- Frontend route guards read the role from the user's profile; Firestore **security rules** enforce data access server-side.

See **ARCHITECTURE.md** for diagrams, the full Firestore collection structure, and API/data flows.

---

## 🧪 Demo login
After seeding: **admin@nayepankh.org / admin123** · or register a new volunteer from the app.

*.env files are gitignored — never commit your keys. Revoke any key that gets exposed.*
