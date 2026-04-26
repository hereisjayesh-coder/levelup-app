# LevelUp - Personal Development System

## 🚀 Setup Instructions

### 1. Install Dependencies
Already done! ✅

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use existing)
3. Enable **Authentication** → Google sign-in method
4. Enable **Firestore Database** → Start in test mode
5. Go to Project Settings → Your apps → Web app
6. Copy your Firebase config

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. Run the App

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

## 📱 Features

- ✅ Daily logging with XP system
- ✅ Fitness tracking (calisthenics plans)
- ✅ Skill roadmap with subtopics
- ✅ Smart recommendation engine
- ✅ Job application tracking
- ✅ Project management
- ✅ Weekly reviews
- ✅ Charts and analytics
- ✅ PWA (installable on mobile)
- ✅ Offline support

## 🎮 XP System

Track your progress across 3 pillars:
- **BODY** - Calisthenics workouts
- **MIND** - Skill development
- **CAREER** - Job applications & projects

Level up from Rookie to Silent OP (Level 12)!

## 📊 Tech Stack

- React 18 + TypeScript
- Vite
- Firebase (Auth + Firestore)
- TailwindCSS
- Zustand (state management)
- Recharts (data visualization)

## 🔒 Privacy

All your data is stored in YOUR Firebase project. You own everything.

---

**Made with 🔥 for personal growth**
"# levelup-app" 
