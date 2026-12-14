# Dog Photos App — מדריך ומפת הפרויקט

אפליקציית MERN לצפייה בתמונות כלבים לפי גזע (באמצעות Dog CEO API), סימון מועדפים ושיתוף בין משתמשים.  
הפרויקט נבנה ב-**4 שכבות פיתוח מדורגות** כדי שצוות של 3 מפתחים יוכל ללמוד ולדחוף קוד בלי התנגשויות ב-Git.

## מבנה התיקיות
- `server/` — שרת Node.js + Express + Mongoose (חבר צוות 1)
- `client/` — אפליקציית React + Vite + React Router (חבר צוות 2 וחבר צוות 3)

## התקנה והרצה מקומית
1. העתיקו את `server/.env.example` ל-`server/.env`.
2. **שרת:** `cd server && npm install && npm run dev` (בדיקת תקינות: `http://localhost:5000/api/health`).
3. **לקוח:** `cd client && npm install && npm run dev` (נפתח ב-`http://localhost:5173`).

## יומן התקדמות לפי שכבות (לעדכון בכל שלב)
- [x] **שכבה 1 (Skeleton):** מבנה תיקיות, מודלים, stubs, ניתוב בסיסי ו-`STUDY_GUIDE_LAYER_1.md`.
- [x] **שכבה 2 (Core):** התחברות/הרשמה אוטומטית, שליפת גזעים ותמונות מ-Dog CEO API, ולייק/ביטול לייק (`STUDY_GUIDE_LAYER_2.md`).
- [x] **שכבה 3 (Social & Profile):** עמודי `FavoritesPage`, `UsersPage`, `UserFavoritesPage`, עדכון תמונת פרופיל, עיצוב מלא ו-`STUDY_GUIDE_LAYER_3.md`.
- [x] **שכבה 4 (Security & Polish):** הוספת אימות עם סיסמאות מגובבות (`bcrypt`), הפרדת נתיבי הרשמה והתחברות, פופ-אובר אימות חלק, לובי דף בית עם תצוגת פורטרטים חיה וליטוש עיצובי מלא.
