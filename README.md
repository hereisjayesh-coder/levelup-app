# LevelUp App

A personal development dashboard for tracking daily habits, fitness workouts, skill growth, and career progress through a gamified XP/level system.

## 🌟 What this app does

`levelup-app` helps users build momentum across three core pillars:
- **Body** — guided workout routines, workout logs, and fitness progression
- **Mind** — skill roadmap, practice tracking, and learning XP
- **Career** — job application tracking, interview milestones, and productivity logging

The app uses Firebase auth and Firestore for user profiles, with localStorage fallback for feature data in the browser.

## 🚀 Key features

- Google sign-in authentication
- Onboarding flow and user profile setup
- Dashboard with XP, level, and progress display
- Daily habit log with XP-based rewards
- Today's workout and fitness progress tracking
- Skill roadmap and detailed skill pages
- Career tracker for applications, interviews, and project milestones
- XP/level progression system with titles from `Rookie` to `Silent OP`
- Toast notifications for feedback
- Tailwind-based responsive UI

## 🧱 Tech stack

- React + TypeScript
- Vite
- Tailwind CSS
- Firebase Auth + Firestore
- Zustand for app state
- React Router DOM for routing
- Recharts for charts and analytics
- Framer Motion for animation support
- React Hot Toast for notifications
- date-fns for date utilities
- jsPDF / xlsx for potential export functionality

## 📁 Project structure

- `src/App.tsx` — main router and auth gating
- `src/main.tsx` — app entry point
- `src/hooks/useAuth.ts` — Firebase auth listener and profile loading
- `src/stores/authStore.ts` — global auth/profile state using Zustand
- `src/services/` — feature services and persistence logic
  - `auth.ts` — Google sign-in and profile operations
  - `firebaseInit.ts` — Firebase initialization
  - `dailyLogService.ts` — daily log persistence
  - `fitnessService.ts` — workout logging
  - `skillsService.ts` — skill progress handling
  - `careerService.ts` — career application data
  - `xpCalculator.ts` — XP scoring rules
- `src/constants/` — app data models and XP thresholds
- `src/pages/` — app screens and feature pages
- `src/components/` — reusable UI components
- `src/utils/` — utility helpers (dates, formatting)

## 📦 Installation

1. Install dependencies:

```bash
npm install
```

2. Create Firebase environment variables.
3. Run the app:

```bash
npm run dev
```

4. Open the local URL shown by Vite.

## 🔧 Firebase setup

1. Create a Firebase project at https://console.firebase.google.com/
2. Enable **Authentication** and configure Google sign-in
3. Enable **Firestore Database**
4. Create a web app and copy the config values
5. Add the values to a `.env.local` file in the project root:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

> The repo includes a temporary default Firebase config in `src/services/firebase.ts`. Replace it with your own values for a real deployment.

## 📜 Available scripts

- `npm run dev` — start development server
- `npm run build` — build production output
- `npm run preview` — preview production build locally
- `npm run lint` — run ESLint

## 🧠 How it works

- `App.tsx` uses Firebase auth state from `useAuth()` to route users.
- Authenticated users are routed to protected screens; unauthenticated users are redirected to `/login`.
- User profile data is stored in Firestore and loaded by the auth hook.
- XP and level logic is defined in `src/constants/xpSystem.ts`.
- Some feature data uses localStorage fallback for daily log, skills, and workout history.

## ✅ Improvements made

This README was updated to add:
- clear project purpose and feature summary
- installation and Firebase configuration steps
- architecture / folder overview
- scripts and usage guidance
- notes about environment variables and temporary config

## 💡 Notes

- The app currently supports Firebase + local browser storage.
- For a complete production deployment, ensure Firebase rules and Firestore security are configured.
- The UI is Tailwind-based and should work well on modern browsers.

## 📬 Contributions

Feel free to open issues or submit PRs for feature additions, bug fixes, or UX improvements.

---

Made for personal growth and productivity tracking.
 
