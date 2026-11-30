/*
 * בעלים: חבר צוות 1 (Backend)
 * תפקיד הקובץ: מנהל את החיבור למסד הנתונים MongoDB באמצעות Mongoose.
 * קשרים: נקרא מתוך server/server.js בעת עליית השרת ומשתמש במשתנה MONGO_URI מתוך server/.env.
 */

import mongoose from "mongoose";

// מפרידים את לוגיקת החיבור לקובץ נפרד כדי ש-server.js יישאר נקי וקל לתחזוקה
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/dog-gallery-app";

  try {
    console.log('MONGO_URI:', process.env.MONGO_URI);
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    // [LAYER 2] ניתן להוסיף כאן לוגיקת ניסיון חוזר או עצירה מסודרת (process.exit(1)) בהתאם לסביבה
  }
};

export default connectDB;
