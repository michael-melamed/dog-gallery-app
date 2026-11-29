/*
 * בעלים: חבר צוות 1 (Backend)
 * תפקיד הקובץ: מגדיר את נתיבי ה-API של תמונות מועדפות (שליפת מועדפים למשתמש והוספה/הסרה של לייק).
 * קשרים: מחובר תחת /api/favorites בתוך server/server.js וישתמש במודל server/models/Favorite.js.
 */

import express from "express";

const router = express.Router();

// נתיב שליפת כל התמונות האהובות של משתמש מסוים (עבור /favorites ו-/users/:user_id)
router.get("/:userId", (req, res) => {
  // [LAYER 2] שלוף את כל רשומות Favorite שבהן user_id תואם ל-req.params.userId
  res.status(501).json({
    message: "TODO [LAYER 2]: GET /api/favorites/:userId not implemented yet",
  });
});

// נתיב Toggle: מוסיף לייק אם אינו קיים, או מסיר אותו אם המשתמש כבר סימן את התמונה
router.post("/toggle", (req, res) => {
  // [LAYER 2] בדוק אם קיים זוג { user_id, url } ב-Favorite; אם כן מחק, אחרת צור חדש
  res.status(501).json({
    message: "TODO [LAYER 2]: POST /api/favorites/toggle not implemented yet",
  });
});

export default router;
