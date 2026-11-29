/*
 * בעלים: חבר צוות 1 (Backend)
 * תפקיד הקובץ: קובץ ההרצה הראשי של שרת ה-Express — מגדיר middleware, מחבר נתיבים ומאזין לפורט.
 * קשרים: מייבא את config/db.js, routes/userRoutes.js ו-routes/favoriteRoutes.js.
 */

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";

// טוען משתני סביבה מקובץ .env לפני השימוש ב-PORT וב-MONGO_URI
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// מאפשר בקשות מצד הלקוח (Vite) ומפענח גוף בקשות JSON אוטומטית
app.use(cors());
app.use(express.json());

// נתיב בדיקת תקינות בסיסי המאפשר לוודא שהשרת חי לפני חיבור שאר השכבות
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", layer: 1 });
});

// חיבור קבצי הנתיבים תחת קידומות אחידות כדי לשמור על API מסודר
app.use("/api/users", userRoutes);
app.use("/api/favorites", favoriteRoutes);

// [LAYER 2] ניתן להוסיף כאן middleware מרכזי לטיפול בשגיאות

// מפעיל את החיבור לדאטהבייס ואז פותח את השרת להאזנה
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
