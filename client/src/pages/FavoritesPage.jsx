/*
 * בעלים: חבר צוות 3 (Frontend Social & Profile)
 * תפקיד הקובץ: עמוד המועדפים (/favorites) המציג את התמונות שהמשתמש המחובר אהב וכפתור "Make profile picture".
 * קשרים: מוגדר ב-App.jsx, משתמש ב-DogCard (חבר צוות 2) ובפונקציות המועדפים/פרופיל ב-services/api.js.
 */

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DogCard from "../components/DogCard.jsx";
import {
  fetchUserFavorites,
  toggleFavorite,
  updateProfilePicture,
} from "../services/api.js";

// מציג את כל תמונות הכלבים שאהב המשתמש המחובר ומאפשר להסיר לייק או להגדיר תמונת פרופיל
export default function FavoritesPage({ currentUser, setCurrentUser }) {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [updatingUrl, setUpdatingUrl] = useState("");

  // שולף את המועדפים של המשתמש המחובר בכל פעם ש-currentUser._id משתנה (ומנקה בהתנתקות)
  useEffect(() => {
    if (!currentUser?._id) {
      setFavorites([]);
      setError("");
      setStatusMessage("");
      return;
    }

    let isMounted = true;

    const loadFavorites = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchUserFavorites(currentUser._id);
        if (isMounted) {
          setFavorites(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load favorites");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadFavorites();
    return () => {
      isMounted = false;
    };
  }, [currentUser?._id]);

  // מסיר תמונה מהמועדפים בשרת ומוחק אותה מיד מהרשימה המוצגת בעמוד
  const handleUnlike = async (url) => {
    if (!currentUser?._id) return;

    setError("");
    setStatusMessage("");
    try {
      const result = await toggleFavorite(currentUser._id, url);
      if (!result.liked) {
        setFavorites((prev) => prev.filter((fav) => fav.url !== url));
      }
    } catch (err) {
      setError(err.message || "Failed to remove favorite");
    }
  };

  // מעדכן את תמונת הפרופיל בשרת ומסנכרן את currentUser ב-App.jsx כדי שכל האתר יתעדכן מיד
  const handleMakeProfilePicture = async (url) => {
    if (!currentUser?._id) return;

    setError("");
    setStatusMessage("");
    setUpdatingUrl(url);
    try {
      const updatedUser = await updateProfilePicture(currentUser._id, url);
      setCurrentUser(updatedUser);
      setStatusMessage("Profile picture updated!");
    } catch (err) {
      setError(err.message || "Failed to update profile picture");
    } finally {
      setUpdatingUrl("");
    }
  };

  if (!currentUser) {
    return (
      <section className="favorites-page">
        <h1>My Favorites</h1>
        <p className="empty-state">
          Please log in from the top navbar to view your favorite dog photos.
        </p>
      </section>
    );
  }

  return (
    <section className="favorites-page">
      {/* כותרת פרופיל המציגה את תמונת הפרופיל הנוכחית של המשתמש המחובר */}
      <div className="profile-header">
        {currentUser.profilePicture ? (
          <img
            src={currentUser.profilePicture}
            alt={`${currentUser.username}'s profile`}
            className="user-avatar"
          />
        ) : (
          <div className="user-avatar user-avatar-fallback" aria-hidden="true">
            {currentUser.username.charAt(0).toUpperCase()}
          </div>
        )}
        <div>
          <h1>{currentUser.username}&apos;s Favorites</h1>
          <p className="muted-text">
            {favorites.length} liked {favorites.length === 1 ? "photo" : "photos"}
          </p>
        </div>
      </div>

      {statusMessage && <p className="status-message">{statusMessage}</p>}
      {error && <p className="error-message">{error}</p>}
      {loading && <p>Loading your favorites...</p>}

      {!loading && !error && favorites.length === 0 && (
        <p className="empty-state">
          You haven&apos;t liked any dog photos yet.{" "}
          <Link to="/gallery/hound">Browse the gallery</Link> to add favorites!
        </p>
      )}

      {!loading && favorites.length > 0 && (
        <div className="dog-grid">
          {favorites.map((fav) => {
            const isCurrentProfile = currentUser.profilePicture === fav.url;
            return (
              <DogCard
                key={fav._id || fav.url}
                url={fav.url}
                isLiked={true}
                onToggleLike={handleUnlike}
                extraAction={
                  <button
                    type="button"
                    className={`profile-btn${isCurrentProfile ? " is-current" : ""}`}
                    disabled={isCurrentProfile || updatingUrl === fav.url}
                    onClick={() => handleMakeProfilePicture(fav.url)}
                  >
                    {isCurrentProfile
                      ? "Current profile picture"
                      : updatingUrl === fav.url
                        ? "Saving..."
                        : "Make profile picture"}
                  </button>
                }
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
