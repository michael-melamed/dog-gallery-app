/*
 * קובץ משותף (ראש הצוות / אתחול פרויקט)
 * תפקיד הקובץ: הגדרות ה-Build ושרת הפיתוח של Vite עבור צד הלקוח (React).
 * קשרים: משמש את client/package.json ומגיש את client/index.html.
 */

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// מגדיר את תוסף React ואת פורט הפיתוח כדי שצד הלקוח ירוץ בצורה אחידה אצל כל חברי הצוות
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
