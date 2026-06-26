# 🏗️ NayePankh AI Impact Hub — Architecture

Firebase-first design. The React frontend talks **directly** to Firebase Auth and Firestore.
A small Express backend exists **only** to keep the Gemini API key off the client and to authorise admin AI actions.

---

## 1. System Diagram

```
                         ┌──────────────────────────────────────┐
                         │              USER (browser)           │
                         └───────────────────┬──────────────────┘
                                             │
                         ┌───────────────────▼──────────────────┐
                         │   FRONTEND — React + Vite + Tailwind  │
                         │           (hosted on Vercel)          │
                         │                                       │
                         │  • Firebase Web SDK (Auth + Firestore)│
                         │  • Service layer (CRUD) in /services  │
                         │  • Route guards via AuthContext       │
                         └───────┬───────────────────┬──────────┘
                                 │                   │
            Auth + Firestore     │                   │   HTTPS (ID token in
            (direct, secured     │                   │   Authorization header)
            by security rules)   │                   │
                                 │                   │
              ┌──────────────────▼───┐      ┌────────▼─────────────────────┐
              │   FIREBASE PLATFORM   │      │  AI BACKEND — Node + Express │
              │                       │      │  (Firebase Functions/Render) │
              │  • Authentication     │      │                              │
              │    - Email/Password   │      │  • Firebase Admin SDK        │
              │    - Google Sign-In   │      │    - verifyIdToken()         │
              │    - Custom claims    │◄─────┤    - admin claim check       │
              │  • Cloud Firestore    │      │  • Gemini (gemini-1.5-flash) │
              │    - security rules   │      │  • Rate limiting             │
              └───────────────────────┘      └────────┬─────────────────────┘
                                                       │
                                              ┌────────▼─────────┐
                                              │  Google Gemini   │
                                              │       API        │
                                              └──────────────────┘
```

**Why a backend at all?** Firestore + Auth need no server. The Express service exists purely so the
**Gemini key stays secret** and admin-only AI tools can be authorised with the Admin SDK.

---

## 2. Firestore Collection Structure

```
users/{uid}
  name            string
  email           string
  role            "volunteer" | "admin"
  status          "pending" | "approved" | "rejected"
  phone, city, bio, experience   string
  skills          string[]
  interests       string[]
  recommendedRole string
  volunteerHours  number
  badges          string[]
  activity        [{ action: string, date: ISO string }]
  createdAt       timestamp

events/{eventId}
  title, description, objectives, requirements   string
  category, location                             string
  date                                           string (YYYY-MM-DD)
  capacity                                       number
  registeredVolunteers                           uid[]      // self-registration
  status                                         "upcoming" | "completed"
  createdBy                                      uid
  createdAt                                      timestamp

campaigns/{campaignId}
  title, description, category   string
  goalAmount, raisedAmount, participants   number
  isActive                       boolean
  createdBy                      uid
  createdAt                      timestamp

registrations/{uid}_{eventId}     // deterministic id prevents duplicates
  volunteerId   uid
  eventId       string
  eventTitle    string
  status        "registered" | "attended"
  createdAt     timestamp

contacts/{contactId}
  name, email, subject, message   string
  isRead                          boolean
  createdAt                       timestamp
```

> Mongoose schemas → Firestore collections mapping: `User → users`, `Event → events`,
> `Campaign → campaigns`, `Contact → contacts`, plus a new `registrations` collection
> (previously an embedded array / join) to allow secure volunteer self-service.

---

## 3. Authentication Flow

```
Email/Password or Google
        │
        ▼
Firebase Auth  ──►  onAuthStateChanged(user)  ──►  AuthContext
        │                                              │
        │                                  fetch users/{uid} profile
        │                                              │
        ▼                                              ▼
  ID token (JWT, managed by Firebase)        merged { uid, email, role, status, ... }
        │                                              │
        │                                   ProtectedRoute checks role
        ▼                                              │
  sent to AI backend for                     volunteer ─► /volunteer/*
  admin-only endpoints                        admin    ─► /admin/*
```

- **No custom JWT / bcrypt.** Firebase mints and verifies tokens.
- On first login a `users/{uid}` doc is created (role `volunteer`, status `pending`).
- Admins are granted a custom claim `{ admin: true }` (via `seed.js` / `setAdmin.js`) **and** `role: "admin"` in Firestore.

---

## 4. API / Data Flows

### A. Direct Firestore (no backend)
```
Component → services/*Service.js → Firebase Web SDK → Firestore
                                                         │
                                              security rules authorise
```
Examples: list/register events, CRUD campaigns (admin), volunteer approval,
profile updates, contact form, analytics aggregation.

### B. AI requests (via Express backend)
```
Component → services/aiService.js
              │  (attaches Firebase ID token if signed in)
              ▼
        POST /api/ai/<feature>
              │
   ┌──────────┴───────────┐
   │ public               │ admin-only
   │ assistant            │ campaign-content
   │ recommend-role       │ email
   │ faq                  │ event-description
   └──────────┬───────────┘
              ▼
   verifyToken (admin routes) → requireAdmin → controller
              ▼
        utils/gemini.js → Gemini API → JSON/text → client
```

### C. Event registration (hybrid)
```
Volunteer clicks Register
      │
      ├─► create registrations/{uid}_{eventId}      (owner-write rule)
      └─► arrayUnion(uid) into events.registeredVolunteers
              (narrow rule: only this field, only adding self)
```

---

## 5. Security Rules Summary

| Collection | Read | Create | Update | Delete |
|---|---|---|---|---|
| users | self / admin | self | self / admin | admin |
| events | public | admin | admin, or self-add to `registeredVolunteers` | admin |
| campaigns | public | admin | admin | admin |
| registrations | owner / admin | owner | owner / admin | owner / admin |
| contacts | admin | public | admin | admin |

Roles are resolved inside rules via `get(users/$(uid)).role == 'admin'`.

---

## 6. Hosting Topology

```
Vercel (client/)  ──HTTPS──►  Firebase Functions (server/)  ──►  Gemini API
     │                              │
     └──────► Firebase Auth ◄───────┘
     └──────► Cloud Firestore ◄──────  (Admin SDK from backend)
```
