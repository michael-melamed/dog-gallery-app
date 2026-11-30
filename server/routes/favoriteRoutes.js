/*
 * בעלים: חבר צוות 1 (Backend)
 * תפקיד הקובץ: מגדיר את נתיבי ה-API של תמונות מועדפות (שליפת מועדפים למשתמש והוספה/הסרה של לייק).
 * קשרים: מחובר תחת /api/favorites בתוך server/server.js וישתמש במודל server/models/Favorite.js.
 */

import express from "express";
import mongoose from "mongoose";
import Favorite from "../models/Favorite.js";

const router = express.Router();

// נתיב שליפת כל התמונות האהובות של משתמש מסוים, מהחדשה לישנה
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    // מוודאים שהמזהה הוא ObjectId תקין לפני פנייה ל-MongoDB כדי למנוע שגיאת CastError
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    const favorites = await Favorite.find({ user_id: userId }).sort({ createdAt: -1 });
    return res.status(200).json(favorites);
  } catch (error) {
    console.error("Fetch favorites error:", error.message);
    return res.status(500).json({ message: "Server error while fetching favorites" });
  }
});

// נתיב Toggle: מוסיף לייק אם אינו קיים, או מסיר אותו אם המשתמש כבר סימן את התמונה
router.post("/toggle", async (req, res) => {
  try {
    const { userId, url } = req.body || {};

    // מאמתים ששני השדות קיימים וש-userId תקין לפני עדכון קולקציית favorites
    if (!userId || !url || typeof url !== "string" || !url.trim()) {
      return res.status(400).json({ message: "userId and url are required" });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    const cleanUrl = url.trim();
    const existing = await Favorite.findOne({ user_id: userId, url: cleanUrl });

    // אם התמונה כבר במועדפים — מסירים אותה (Unlike)
    if (existing) {
      await Favorite.deleteOne({ _id: existing._id });
      return res.status(200).json({ liked: false, url: cleanUrl });
    }

    // אחרת — יוצרים רשומת לייק חדשה (Like)
    const favorite = await Favorite.create({ user_id: userId, url: cleanUrl });
    return res.status(201).json({ liked: true, favorite });
  } catch (error) {
    console.error("Toggle favorite error:", error.message);
    return res.status(500).json({ message: "Server error while toggling favorite" });
  }
});

export default router;
