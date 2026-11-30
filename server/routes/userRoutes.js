/*
 * בעלים: חבר צוות 1 (Backend)
 * תפקיד הקובץ: מגדיר את נתיבי ה-API של משתמשים (התחברות/הרשמה אוטומטית, שליפת משתמשים ועדכון תמונת פרופיל).
 * קשרים: מחובר תחת /api/users בתוך server/server.js וישתמש במודל server/models/User.js.
 */

import express from "express";
import User from "../models/User.js";

const router = express.Router();

// נתיב התחברות והרשמה אוטומטית: מחפש משתמש לפי username ואם אינו קיים יוצר אותו במסד הנתונים
router.post("/login", async (req, res) => {
  try {
    const rawUsername = req.body?.username;
    if (typeof rawUsername !== "string" || !rawUsername.trim()) {
      return res.status(400).json({ message: "Username is required" });
    }

    const username = rawUsername.trim();

    // בודקים אם המשתמש כבר קיים כדי להתחבר אליו במקום ליצור כפילות
    let user = await User.findOne({ username });
    let statusCode = 200;

    // אם המשתמש אינו קיים, יוצרים אותו אוטומטית (הרשמה ללא סיסמה בשלב זה)
    if (!user) {
      user = await User.create({ username });
      statusCode = 201;
    }

    return res.status(statusCode).json({
      _id: user._id,
      username: user.username,
      profilePicture: user.profilePicture,
    });
  } catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).json({ message: "Server error during login" });
  }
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
