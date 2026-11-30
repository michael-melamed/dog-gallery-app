/*
 * בעלים: חבר צוות 2 (Frontend Core & Gallery)
 * תפקיד הקובץ: תפריט הניווט העליון הקבוע לכל הנתיבים ואזור ההתחברות/התנתקות.
 * קשרים: מוצג בתוך App.jsx ומקבל ממנו את currentUser, onLogin ו-onLogout כ-props.
 */

import { useState } from "react";
import { Link } from "react-router-dom";

// מציג קישורי ניווט לכל עמודי האתר ומנהל את טופס ההתחברות המקומי או כפתור ההתנתקות
export default function Navbar({ currentUser, onLogin, onLogout }) {
  // state מקומי עבור שדה שם המשתמש, מצב טעינה והודעת שגיאה של טופס ההתחברות
  const [username, setUsername] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // שולח את שם המשתמש אל onLogin ב-App.jsx ומאפס את השדה לאחר התחברות מוצלחת
  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) {
      setError("Enter a username");
      return;
    }

    setError("");
    setIsSubmitting(true);
    try {
      await onLogin(trimmed);
      setUsername("");
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <header className="navbar">
      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/gallery/hound">Gallery</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/users">Users</Link>
      </nav>

      {/* אזור ההתחברות: מתחלף אוטומטית בין טופס התחברות לבין ברכת שלום וכפתור התנתקות */}
      <div className="navbar-auth">
        {currentUser ? (
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span>Hello, {currentUser.username}</span>
            <button type="button" onClick={onLogout}>
              Logout
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={isSubmitting}
              aria-label="Username"
            />
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Logging in..." : "Login"}
            </button>
            {error && (
              <span style={{ color: "#fca5a5", fontSize: "0.85rem" }}>{error}</span>
            )}
          </form>
        )}
      </div>
    </header>
  );
}
