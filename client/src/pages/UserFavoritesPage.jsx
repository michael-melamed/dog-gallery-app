/*
 * בעלים: חבר צוות 3 (Frontend Social & Profile)
 * תפקיד הקובץ: עמוד המועדפים של משתמש אחר (/users/:user_id) שבו המשתמש המחובר יכול לסמן לייק גם על תמונות אלו.
 * קשרים: מוגדר ב-App.jsx, משתמש ב-DogCard (חבר צוות 2) וב-fetchUserById / fetchUserFavorites / toggleFavorite ב-api.js.
 */

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import DogCard from "../components/DogCard.jsx";
import {
  fetchUserById,
  fetchUserFavorites,
  toggleFavorite,
} from "../services/api.js";

// מציג את התמונות שאהב משתמש מסוים ומאפשר למשתמש המחובר לסמן עליהן Like/Unlike עבור עצמו
export default function UserFavoritesPage({ currentUser }) {
  // useParams שולף את :user_id מהנתיב /users/:user_id
  const { user_id } = useParams();

  const [profileUser, setProfileUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Set של כתובות URL שהמשתמש המחובר עצמו אהב — כדי להציג מצב Like/Unlike מדויק על תמונות של משתמש אחר
  const [myLikedUrls, setMyLikedUrls] = useState(() => new Set());
  const [actionError, setActionError] = useState("");

  // שולף במקביל את פרטי המשתמש המוצג ואת רשימת התמונות שהוא אהב בכל שינוי של user_id
  useEffect(() => {
    let isMounted = true;

    const loadProfileAndFavorites = async () => {
      setLoading(true);
      setError("");
      try {
        const [userData, favData] = await Promise.all([
          fetchUserById(user_id),
          fetchUserFavorites(user_id),
        ]);
        if (isMounted) {
          setProfileUser(userData);
          setFavorites(favData);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load user's favorites");
          setProfileUser(null);
          setFavorites([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadProfileAndFavorites();
    return () => {
      isMounted = false;
    };
  }, [user_id]);

  // מסנכרן את רשימת הלייקים של המשתמש המחובר (או מנקה אותה בהתנתקות)
  useEffect(() => {
    if (!currentUser?._id) {
      setMyLikedUrls(new Set());
      return;
    }

    let isMounted = true;

    const loadMyFavorites = async () => {
      try {
        const myFavs = await fetchUserFavorites(currentUser._id);
        if (isMounted) {
          setMyLikedUrls(new Set(myFavs.map((fav) => fav.url)));
        }
      } catch (err) {
        if (isMounted) {
          setActionError(err.message || "Failed to load your likes");
        }
      }
    };

    loadMyFavorites();
    return () => {
      isMounted = false;
    };
  }, [currentUser?._id]);

  // מאפשר למשתמש המחובר לסמן או להסיר לייק על תמונות שמשתמש אחר אהב
  const handleToggleLike = async (url) => {
    if (!currentUser?._id) {
      window.alert("Please log in from the top navbar to like dog photos.");
      return;
    }

    setActionError("");
    try {
      const result = await toggleFavorite(currentUser._id, url);
      setMyLikedUrls((prev) => {
        const next = new Set(prev);
        if (result.liked) {
          next.add(url);
        } else {
          next.delete(url);
        }
        return next;
      });
    } catch (err) {
      setActionError(err.message || "Failed to update favorite");
    }
  };

  return (
    <section className="user-favorites-page">
      <p>
        <Link to="/users" className="back-link">
          &larr; Back to all users
        </Link>
      </p>

      {loading && <p>Loading user favorites...</p>}
      {error && <p className="error-message">{error}</p>}

      {!loading && !error && profileUser && (
        <>
          <div className="profile-header">
            {profileUser.profilePicture ? (
              <img
                src={profileUser.profilePicture}
                alt={`${profileUser.username}'s profile`}
                className="user-avatar"
              />
            ) : (
              <div className="user-avatar user-avatar-fallback" aria-hidden="true">
                {profileUser.username.charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <h1>{profileUser.username}&apos;s Liked Dogs</h1>
              <p className="muted-text">
                {favorites.length} liked {favorites.length === 1 ? "photo" : "photos"}
              </p>
            </div>
          </div>

          {actionError && <p className="error-message">{actionError}</p>}

          {favorites.length === 0 ? (
            <p className="empty-state">
              {profileUser.username} hasn&apos;t liked any dog photos yet.
            </p>
          ) : (
            <div className="dog-grid">
              {favorites.map((fav) => (
                <DogCard
                  key={fav._id || fav.url}
                  url={fav.url}
                  isLiked={myLikedUrls.has(fav.url)}
                  onToggleLike={handleToggleLike}
                />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
