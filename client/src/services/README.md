# `client/src/services/` — שכבת התקשורת וה-API (חבר צוות 2)

## קבצים בתיקייה
- `api.js` — מרכז את כתובות הבסיס (`API_BASE_URL`, `DOG_API_BASE_URL`) וכל פונקציות ה-`fetch`:
  - **ממומש בשכבה 2:** `fetchAllBreeds`, `fetchDogsByBreed`, `loginUser`, `fetchUserFavorites`, `toggleFavorite`.
  - **ממתין לשכבה 3 (stubs):** `fetchUsers`, `fetchUserById`, `updateProfilePicture`.

## סטטוס פיתוח
- [x] **שכבה 1:** הגדרת כל חתימות הפונקציות.
- [x] **שכבה 2:** מימוש Dog CEO API, התחברות ומועדפים.
- [ ] **שכבה 3:** מימוש קריאות המשתמשים ועדכון תמונת הפרופיל.
- [ ] **שכבה 4:** עדכון `loginUser` / הוספת הרשמה עם סיסמה.
