# `server/models/` — מודלים וסכמות Mongoose (חבר צוות 1)

## קבצים בתיקייה
- `User.js` — סכמת קולקציית `users`: שומרת `username` (חובה וייחודי) ו-`profilePicture` (ברירת מחדל `""`).
- `Favorite.js` — סכמת קולקציית `favorites`: שומרת `user_id` (`ObjectId` עם `ref: "User"`) ו-`url`, כולל אינדקס משולב ייחודי `{ user_id: 1, url: 1 }` למניעת לייקים כפולים.

## סטטוס פיתוח
- [x] **שכבה 1:** הגדרת שתי הסכמות והאינדקס הייחודי.
- [ ] **שכבה 4:** הוספת שדה `passwordHash` למודל `User.js`.
