# Azodha Onboarding Assignment

A multi-step onboarding flow built with **React 18 + TypeScript + Redux Toolkit + Formik + Material UI**.

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 🔐 Demo Credentials

| Field    | Value        |
|----------|--------------|
| Username | user123      |
| Password | password123  |

## 📋 Features

- **Login** — Formik + Yup validation, show/hide password
- **Step 1 – Personal Profile** — Name, age, email, profile picture upload (base64)
- **Step 2 – Favorite Songs** — Dynamic list with Formik FieldArray (add / remove)
- **Step 3 – Payment Info** — Auto-formatted card number, MM/YY expiry, CVV masking
- **Step 4 – Success** — Auto-redirects to Home after 3 seconds
- **Home Page** — Full profile summary; Logout resets everything

## 🏗️ Project Structure

```
src/
├── types/              # TypeScript interfaces
├── store/
│   ├── index.ts        # Redux store + localStorage middleware
│   └── slices/onboardingSlice.ts
├── utils/storage.ts    # localStorage helpers
├── hooks/redux.ts      # Typed hooks
├── components/         # PageLayout, OnboardingStepper
└── pages/
    ├── LoginPage.tsx
    ├── OnboardingPage.tsx
    ├── HomePage.tsx
    └── steps/          # StepPersonalProfile, StepFavoriteSongs, StepPaymentInfo, StepSuccess
```

## 💾 Persistence Logic

State saved to localStorage on every Redux action via store.subscribe().
- Mid-flow close & reopen → resumes from last step
- Completed onboarding close & reopen → redirects straight to Home
- Logout → clears localStorage + resets Redux state

## 🛠️ Tech Stack

React 18, TypeScript, Redux Toolkit, Formik, Yup, Material UI v9, React Router v6, Vite
