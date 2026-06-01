# MediBridge Triage

A premium full-stack healthcare web application built with Next.js, Tailwind CSS, TypeScript, Express, Firebase Firestore, Firebase Auth, and AI-powered symptom triage.

## Features

- AI-powered symptom triage
- Multilingual healthcare support
- Medical report upload and management
- Appointment request tracking
- Doctor discovery with map search
- Prescription and reminder management
- Admin dashboard and analytics
- Dark mode, PWA support, offline-ready design

## Folder structure

- `frontend/` — Next.js 15 app, UI components, Firebase client integration
- `backend/` — Express API, Firebase Admin integration, secure REST endpoints

## Setup

1. Install dependencies:
   ```bash
   npm install
   npm install --workspace frontend
   npm install --workspace backend
   ```
2. Create `.env.local` in `frontend/` and `.env` in `backend/` from examples.
3. Start development:
   ```bash
   npm run dev:frontend
   npm run dev:backend
   ```

## Deployment

- Frontend: Vercel or Firebase Hosting
- Backend: Firebase Cloud Functions / Render / Railway
- Database: Firebase Firestore
- Auth: Firebase Authentication

## Environment variables

- Copy `frontend/.env.example` to `frontend/.env.local`
- Copy `backend/.env.example` to `backend/.env`
- Provide your Firebase and OpenAI values

## Testing workflow

1. Install dependencies:
   ```bash
   npm install
   npm install --workspace frontend
   npm install --workspace backend
   ```
2. Start backend server:
   ```bash
   npm run dev:backend
   ```
3. Start frontend app:
   ```bash
   npm run dev:frontend
   ```
4. Open `http://localhost:3000` to view the landing page.
5. Use `http://localhost:3000/triage` for the symptom triage module and `http://localhost:3000/dashboard` for the user dashboard.

## Sample data

- Create a patient account using the registration flow.
- Upload reports via `/api/reports/upload`.
- Request appointments through `/api/appointments`.
- Add medication reminders with `/api/reminders`.
- Review triage suggestions through `/api/triage/analyze`.
