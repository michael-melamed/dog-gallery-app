/*
 * בעלים: חבר צוות 3 (Frontend Social & Profile)
 * תפקיד הקובץ: עמוד רשימת כל המשתמשים (/users) המציג שם משתמש ותמונת פרופיל עם קישור למועדפים שלהם.
 * קשרים: מוגדר ב-App.jsx, מקשר אל /users/:user_id ומשתמש ב-fetchUsers מתוך services/api.js.
 */

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchUsers } from "../services/api.js";

// שולף ומציג את כל המשתמשים באתר כדי שנוכל להיכנס לגלריית המועדפים של כל אחד מהם
export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // טוען את רשימת כל המשתמשים פעם אחת בעליית העמוד
  useEffect(() => {
    let isMounted = true;

    const loadUsers = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchUsers();
        if (isMounted) {
          setUsers(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load users");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadUsers();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="users-page">
      <h1>Users</h1>
      <p className="muted-text">Click any user to explore the dog photos they liked.</p>

      {loading && <p>Loading users...</p>}
      {error && <p className="error-message">{error}</p>}

      {!loading && !error && users.length === 0 && (
        <p className="empty-state">No users yet. Log in from the top navbar to be the first!</p>
      )}

      {!loading && !error && users.length > 0 && (
        <div className="users-grid">
          {users.map((user) => (
            <Link key={user._id} to={`/users/${user._id}`} className="user-card">
              {user.profilePicture ? (
                <img
                  src={user.profilePicture}
                  alt={`${user.username}'s profile`}
                  className="user-avatar"
                  loading="lazy"
                />
              ) : (
                <div className="user-avatar user-avatar-fallback" aria-hidden="true">
                  {user.username.charAt(0).toUpperCase()}
                </div>
              )}
              <span className="user-card-name">{user.username}</span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
