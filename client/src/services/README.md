# `client/src/services/` — שכבת התקשורת וה-API (חבר צוות 2)

## קבצים בתיקייה
- `api.js` — מרכז את כתובות הבסיס (`API_BASE_URL`, `DOG_API_BASE_URL`) וכל פונקציות ה-`fetch`:
  - **ממומש בשכבה 2:** `fetchAllBreeds`, `fetchDogsByBreed`, `loginUser`, `fetchUserFavorites`, `toggleFavorite`.
  - **ממומש בשכבה 3:** `fetchUsers`, `fetchUserById`, `updateProfilePicture`.
  - **ממומש בשכבה 4:** `registerUser(username, password)` ועדכון `loginUser(username, password)`.

## סטטוס פיתוח
- [x] **שכבה 1:** הגדרת כל חתימות הפונקציות.
- [x] **שכבה 2:** מימוש Dog CEO API, התחברות ומועדפים.
- [x] **שכבה 3:** מימוש קריאות המשתמשים ועדכון תמונת הפרופיל.
- [x] **שכבה 4:** הוספת `registerUser` ועדכון `loginUser` לשליחת `username` ו-`password`.
