/*
 * בעלים: חבר צוות 1 (Backend)
 * תפקיד הקובץ: מגדיר את נתיבי ה-API של משתמשים (התחברות/הרשמה אוטומטית, שליפת משתמשים ועדכון תמונת פרופיל).
 * קשרים: מחובר תחת /api/users בתוך server/server.js ומשתמש במודל server/models/User.js.
 */

import express from "express";
import mongoose from "mongoose";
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

// נתיב שליפת כל המשתמשים עבור עמוד הקהילה (/users), ממוינים לפי שם משתמש
router.get("/", async (req, res) => {
  try {
    // מחזירים רק את השדות הציבוריים הנדרשים (בלי לחשוף בעתיד שדות רגישים כמו passwordHash)
    const users = await User.find()
      .select("_id username profilePicture")
      .sort({ username: 1 });
    return res.status(200).json(users);
  } catch (error) {
    console.error("Fetch users error:", error.message);
    return res.status(500).json({ message: "Server error while fetching users" });
  }
});

// נתיב שליפת משתמש בודד לפי מזהה עבור עמוד המועדפים של משתמש אחר (/users/:user_id)
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // מוודאים שהמזהה הוא ObjectId תקין לפני פנייה ל-MongoDB כדי להחזיר 400 במקום 500
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid user id" });
    }

    const user = await User.findById(id).select("_id username profilePicture");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(user);
  } catch (error) {
    console.error("Fetch user by id error:", error.message);
    return res.status(500).json({ message: "Server error while fetching user" });
  }
});

// נתיב עדכון תמונת פרופיל מתוך עמוד המועדפים ("Make profile picture")
router.patch("/:id/profile-picture", async (req, res) => {
  try {
    const { id } = req.params;
    const rawUrl = req.body?.profilePicture;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid user id" });
    }

    if (typeof rawUrl !== "string" || !rawUrl.trim()) {
      return res.status(400).json({ message: "profilePicture URL is required" });
    }

    // new: true מחזיר את מסמך המשתמש לאחר העדכון כדי שנוכל לעדכן מיד את currentUser בצד הלקוח
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { profilePicture: rawUrl.trim() },
      { new: true }
    ).select("_id username profilePicture");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Update profile picture error:", error.message);
    return res.status(500).json({ message: "Server error while updating profile picture" });
  }
});

export default router;
