/*
 * בעלים: חבר צוות 1 (Backend)
 * תפקיד הקובץ: מגדיר את הסכמה והמודל של קולקציית favorites (קישור בין משתמש ל-URL של תמונה שאהב).
 * קשרים: מתייחס למודל User מתוך server/models/User.js ומשמש את server/routes/favoriteRoutes.js.
 */

import mongoose from "mongoose";

// כל מסמך מייצג "לייק" אחד של משתמש מסוים לתמונת כלב מסוימת
const favoriteSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// אינדקס משולב ייחודי מבטיח ברמת הדאטהבייס שמשתמש לעולם לא יוכל לסמן לייק לאותה תמונה פעמיים
favoriteSchema.index({ user_id: 1, url: 1 }, { unique: true });

// יצירת המודל לקולקציית favorites
const Favorite = mongoose.model("Favorite", favoriteSchema);

export default Favorite;
