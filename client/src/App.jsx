/*
 * בעלים: חבר צוות 2 (Frontend Core & Gallery)
 * תפקיד הקובץ: הקומפוננטה הראשית — מנהלת את הניתוב (React Router) ואת ה-state של המשתמש המחובר.
 * קשרים: מיובאת ב-main.jsx, מציגה את Navbar ואת כל 5 העמודים (חבר צוות 2 וחבר צוות 3).
 */

import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";
import FavoritesPage from "./pages/FavoritesPage.jsx";
import UsersPage from "./pages/UsersPage.jsx";
import UserFavoritesPage from "./pages/UserFavoritesPage.jsx";

// מחזיקה את currentUser במקום המרכזי ביותר כדי שכל העמודים וה-Navbar יוכלו לקרוא אותו
export default function App() {
  // זהות המשתמש המחובר חייבת להישמר ב-state בתוך App (null כאשר אין משתמש מחובר)
  const [currentUser, setCurrentUser] = useState(null);

  // [LAYER 2] כאן נוסיף פונקציות handleLogin ו-handleLogout שמתקשרות עם api.js ומעדכנות את currentUser

  return (
    <BrowserRouter>
      {/* התפריט העליון מוצג מעל כל הנתיבים באתר */}
      <Navbar currentUser={currentUser} setCurrentUser={setCurrentUser} />

      <main className="page-container">
        <Routes>
          <Route path="/" element={<HomePage currentUser={currentUser} />} />
          {/* אם נכנסים ל-/gallery בלי שם גזע, מפנים אוטומטית לגזע ברירת מחדל */}
          <Route path="/gallery" element={<Navigate to="/gallery/hound" replace />} />
          <Route path="/gallery/:breed" element={<GalleryPage currentUser={currentUser} />} />
          <Route
            path="/favorites"
            element={
              <FavoritesPage currentUser={currentUser} setCurrentUser={setCurrentUser} />
            }
          />
          <Route path="/users" element={<UsersPage />} />
          <Route
            path="/users/:user_id"
            element={<UserFavoritesPage currentUser={currentUser} />}
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
