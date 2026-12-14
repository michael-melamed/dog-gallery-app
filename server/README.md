# `server/` — שרת ה-Backend (חבר צוות 1)

שרת Express המתחבר ל-MongoDB באמצעות Mongoose ומספק API לצד הלקוח.

## מבנה וקבצים
- `server.js` — נקודת הכניסה: טוען `.env`, מפעיל `cors` ו-`express.json`, מחבר נתיבים ומגדיר `GET /api/health`.
- `.env.example` — תבנית למשתני סביבה (`PORT`, `MONGO_URI`).
- `package.json` — תלויות השרת (`express`, `mongoose`, `bcrypt`, `cors`, `dotenv`) ופקודות `start` / `dev`.
- `config/` — חיבור למסד הנתונים (`db.js`).
- `models/` — סכמות Mongoose (`User.js`, `Favorite.js`).
- `routes/` — נתיבי ה-API (`userRoutes.js`, `favoriteRoutes.js`).

## סטטוס פיתוח
- [x] **שכבה 1:** הגדרת השרת, חיבור DB, מודלים מלאים ו-route stubs.
- [x] **שכבה 2:** מימוש `POST /api/users/login`, `GET /api/favorites/:userId` ו-`POST /api/favorites/toggle`.
- [x] **שכבה 3:** מימוש `GET /api/users`, `GET /api/users/:id` ו-`PATCH /api/users/:id/profile-picture`.
- [x] **שכבה 4:** הוספת גיבוב סיסמאות ב-`bcrypt` (`pre("save")` + `comparePassword`) והפרדת `POST /api/users/register` ו-`POST /api/users/login`.
