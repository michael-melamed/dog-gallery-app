# `client/src/` — קוד המקור של React (חברי צוות 2 ו-3)

## קבצים ותיקיות
- `main.jsx` — נקודת הכניסה: מרנדר את `App.jsx` ומייבא את `styles/app.css` (קובץ משותף).
- `App.jsx` — הניתוב הראשי (`BrowserRouter`, 5 נתיבים) ושמירת `currentUser` ב-state (חבר צוות 2).
- `components/` — קומפוננטות משותפות (`Navbar`, `BreedSidebar`, `DogCard`).
- `pages/` — עמודי האפליקציה (`HomePage`, `GalleryPage`, `FavoritesPage`, `UsersPage`, `UserFavoritesPage`).
- `services/` — קריאות רשת לשרת המקומי ול-Dog CEO API (`api.js`).
- `styles/` — קבצי עיצוב (`app.css`).

## סטטוס פיתוח
- [x] **שכבה 1:** חיבור ראשי של הניתוב והעמודים.
- [x] **שכבה 2:** ניהול `handleLogin` ו-`handleLogout` מתוך `App.jsx`.
- [x] **שכבה 3–4:** חיבור עמודי הקהילה והמועדפים, הוספת `handleRegister` ועדכון `handleLogin` לתמיכה בסיסמאות, וליטוש עיצובי מלא.
