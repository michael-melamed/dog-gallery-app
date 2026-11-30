# `server/routes/` — נתיבי ה-API של השרת (חבר צוות 1)

## קבצים בתיקייה
- `userRoutes.js` — נתיבים תחת `/api/users`:
  - `POST /login` — התחברות והרשמה אוטומטית לפי `username` (**ממומש בשכבה 2**).
  - `GET /` — שליפת כל המשתמשים (`501` stub עד שכבה 3).
  - `GET /:id` — שליפת משתמש בודד (`501` stub עד שכבה 3).
  - `PATCH /:id/profile-picture` — עדכון תמונת פרופיל (`501` stub עד שכבה 3).
- `favoriteRoutes.js` — נתיבים תחת `/api/favorites`:
  - `GET /:userId` — שליפת מועדפים של משתמש מהחדש לישן (**ממומש בשכבה 2**).
  - `POST /toggle` — הוספת או הסרת לייק לתמונה (**ממומש בשכבה 2**).

## סטטוס פיתוח
- [x] **שכבה 1:** הגדרת כל הנתיבים כ-stubs (`501`).
- [x] **שכבה 2:** מימוש `POST /login`, `GET /:userId`, `POST /toggle`.
- [ ] **שכבה 3:** מימוש `GET /`, `GET /:id`, `PATCH /:id/profile-picture`.
- [ ] **שכבה 4:** עדכון `POST /login` / הוספת הרשמה עם סיסמה.
