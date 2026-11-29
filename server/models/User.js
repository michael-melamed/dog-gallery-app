/*
 * בעלים: חבר צוות 1 (Backend)
 * תפקיד הקובץ: מגדיר את הסכמה והמודל של קולקציית users (שם משתמש ותמונת פרופיל).
 * קשרים: משמש את server/routes/userRoutes.js ומקושר כ-ref מתוך server/models/Favorite.js.
 */

import mongoose from "mongoose";

// סכמת המשתמש שומרת שם משתמש ייחודי ותמונת פרופיל אופציונלית (ללא סיסמאות בשלב זה)
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    profilePicture: {
      type: String,
      default: "",
    },
    // [LAYER 4] כאן נוסיף בעתיד שדה passwordHash לאחר שנרחיב לאימות עם סיסמאות
  },
  { timestamps: true }
);

// יצירת המודל המאפשר לשלוף, ליצור ולעדכן מסמכים בקולקציית users ב-MongoDB
const User = mongoose.model("User", userSchema);

export default User;
