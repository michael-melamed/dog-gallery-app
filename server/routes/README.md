# `server/routes/` — נתיבי ה-API של השרת (חבר צוות 1)

## קבצים בתיקייה
- `userRoutes.js` — נתיבים תחת `/api/users`:
  - `POST /register` — הרשמת משתמש חדש עם `username` ו-`password` מגובב (`409` במקרה של שם תפוס) (**ממומש בשכבה 4**).
  - `POST /login` — אימות משתמש קיים מול `comparePassword` עם `.select("+password")` ו-`401` גנרי (**עודכן בשכבה 4**).
  - `GET /` — שליפת כל המשתמשים (**ממומש בשכבה 3**).
  - `GET /:id` — שליפת משתמש בודד (**ממומש בשכבה 3**).
  - `PATCH /:id/profile-picture` — עדכון תמונת פרופיל (**ממומש בשכבה 3**).
- `favoriteRoutes.js` — נתיבים תחת `/api/favorites`:
  - `GET /:userId` — שליפת מועדפים של משתמש מהחדש לישן (**ממומש בשכבה 2**).
  - `POST /toggle` — הוספת או הסרת לייק לתמונה (**ממומש בשכבה 2**).

## סטטוס פיתוח
- [x] **שכבה 1:** הגדרת כל הנתיבים כ-stubs (`501`).
- [x] **שכבה 2:** מימוש `POST /login`, `GET /:userId`, `POST /toggle`.
- [x] **שכבה 3:** מימוש `GET /`, `GET /:id`, `PATCH /:id/profile-picture`.
- [x] **שכבה 4:** הוספת `POST /register` ועדכון `POST /login` לאימות מאובטח עם סיסמה.
