# `server/models/` — מודלים וסכמות Mongoose (חבר צוות 1)

## קבצים בתיקייה
- `User.js` — סכמת קולקציית `users`: שומרת `username` (חובה וייחודי), `password` (חובה, מינימום 6 תווים, `select: false`, מגובב אוטומטית ב-`pre("save")` עם `bcrypt` + מתודת `comparePassword`), ו-`profilePicture` (ברירת מחדל `""`).
- `Favorite.js` — סכמת קולקציית `favorites`: שומרת `user_id` (`ObjectId` עם `ref: "User"`) ו-`url`, כולל אינדקס משולב ייחודי `{ user_id: 1, url: 1 }` למניעת לייקים כפולים.

## סטטוס פיתוח
- [x] **שכבה 1:** הגדרת שתי הסכמות והאינדקס הייחודי.
- [x] **שכבה 4:** הוספת שדה `password` מגובב (`bcrypt`), `pre("save")` hook ומתודת `comparePassword` למודל `User.js`.
