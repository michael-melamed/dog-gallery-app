/*
 * בעלים: חבר צוות 2 (Frontend Core & Gallery)
 * תפקיד הקובץ: תפריט הניווט העליון הקבוע לכל הנתיבים ואזור ההתחברות/התנתקות.
 * קשרים: מוצג בתוך App.jsx ומקבל ממנו את currentUser ו-setCurrentUser כ-props.
 */

import { Link } from "react-router-dom";

// מציג קישורי ניווט לכל עמודי האתר ובשכבה 2 ינהל גם את טופס ההתחברות/כפתור ההתנתקות
export default function Navbar({ currentUser, setCurrentUser }) {
  // [LAYER 2] הוסף כאן useState עבור שדה הקלט username וחבר ל-loginUser מ-services/api.js
  void setCurrentUser;

  return (
    <header className="navbar">
      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/gallery/hound">Gallery</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/users">Users</Link>
      </nav>

      {/* אזור ההתחברות: בשכבה 1 מוצג מציין מקום בלבד עד לחיבור ה-API בשכבה 2 */}
      <div className="navbar-auth">
        {currentUser ? (
          <span>Logged in as {currentUser.username} (Logout TODO [LAYER 2])</span>
        ) : (
          <span>[LAYER 2: Username input + Login button]</span>
        )}
      </div>
    </header>
  );
}
