/*
 * בעלים: חבר צוות 1 (Backend)
 * תפקיד הקובץ: מגדיר את נתיבי ה-API של משתמשים (התחברות/הרשמה אוטומטית, שליפת משתמשים ועדכון תמונת פרופיל).
 * קשרים: מחובר תחת /api/users בתוך server/server.js וישתמש במודל server/models/User.js.
 */

import express from "express";

const router = express.Router();

// נתיב התחברות: בשכבה 2 יחפש משתמש לפי username ואם אינו קיים ייצור אותו אוטומטית
router.post("/login", (req, res) => {
  // [LAYER 2] חפש משתמש לפי req.body.username או צור חדש ב-User.findOne / User.create
  res.status(501).json({ message: "TODO [LAYER 2]: POST /api/users/login not implemented yet" });
});

// נתיב שליפת כל המשתמשים עבור עמוד הקהילה (/users)
router.get("/", (req, res) => {
  // [LAYER 2] שלוף את כל המשתמשים מתוך User.find() והחזר JSON
  res.status(501).json({ message: "TODO [LAYER 2]: GET /api/users not implemented yet" });
});

// נתיב שליפת משתמש בודד לפי מזהה עבור עמוד הפרופיל/מועדפים של משתמש אחר (/users/:user_id)
router.get("/:id", (req, res) => {
  // [LAYER 2] שלוף משתמש לפי req.params.id באמצעות User.findById
  res.status(501).json({ message: "TODO [LAYER 2]: GET /api/users/:id not implemented yet" });
});

// נתיב עדכון תמונת פרופיל מתוך עמוד המועדפים ("Make profile picture")
router.patch("/:id/profile-picture", (req, res) => {
  // [LAYER 3] עדכן את profilePicture של המשתמש לפי req.params.id ו-req.body.profilePicture
  res.status(501).json({
    message: "TODO [LAYER 3]: PATCH /api/users/:id/profile-picture not implemented yet",
  });
});

export default router;
