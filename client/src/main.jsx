/*
 * קובץ משותף (ראש הצוות / אתחול פרויקט)
 * תפקיד הקובץ: נקודת הכניסה של React — מחברת את קומפוננטת App אל האלמנט #root ב-DOM.
 * קשרים: מייבא את App.jsx (חבר צוות 2) ואת styles/app.css (חבר צוות 3), ונטען מ-index.html.
 */

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles/app.css";

// מרנדר את האפליקציה בתוך StrictMode כדי לאתר בעיות וטעויות נפוצות כבר בזמן פיתוח
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
