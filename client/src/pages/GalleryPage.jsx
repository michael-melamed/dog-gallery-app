/*
 * בעלים: חבר צוות 2 (Frontend Core & Gallery)
 * תפקיד הקובץ: עמוד גלריית התמונות לפי גזע (/gallery/:breed) הכולל תפריט צד וסימון לייקים.
 * קשרים: מוגדר ב-App.jsx, מציג את BreedSidebar ו-DogCard ומשתמש ב-services/api.js.
 */

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


import BreedSidebar from "../components/BreedSidebar.jsx";
import DogCard from "../components/DogCard.jsx";
import {
  fetchDogsByBreed,
  fetchUserFavorites,
  toggleFavorite,
} from "../services/api.js";

// קורא את שם הגזע מהכתובת (URL), טוען את תמונות הגזע ומסנכרן את מצב הלייקים של המשתמש המחובר
export default function GalleryPage({ currentUser }) {
  // useParams שולף את הפרמטר הדינמי :breed (עם ברירת מחדל "hound" אם חסר)
  const { breed = "hound" } = useParams();

  const [images, setImages] = useState([]);
  const [loadingImages, setLoadingImages] = useState(true);
  const [imagesError, setImagesError] = useState("");

  // Set של כתובות URL אהובות מאפשר בדיקה מהירה O(1) אם תמונה מסוימת מסומנת בלייק
  const [likedUrls, setLikedUrls] = useState(() => new Set());
  const [actionMessage, setActionMessage] = useState("");

  // טוען מחדש 12 תמונות מ-Dog CEO API בכל פעם שהמשתמש עובר לגזע אחר
  useEffect(() => {
    let isMounted = true;

    const loadDogs = async () => {
      setLoadingImages(true);
      setImagesError("");
      try {
        const urls = await fetchDogsByBreed(breed);
        if (isMounted) {
          setImages(urls);
        }
      } catch (err) {
        if (isMounted) {
          setImagesError(err.message || "Failed to load dog photos");
          setImages([]);
        }
      } finally {
        if (isMounted) {
          setLoadingImages(false);
        }
      }
    };

    loadDogs();
    return () => {
      isMounted = false;
    };
  }, [breed]);

  // שולף את המועדפים של המשתמש בעת התחברות, ומנקה אותם מיד בעת התנתקות
  useEffect(() => {
    if (!currentUser?._id) {
      setLikedUrls(new Set());
      return;
    }

    let isMounted = true;

    const loadFavorites = async () => {
      try {
        const favorites = await fetchUserFavorites(currentUser._id);
        if (isMounted) {
          setLikedUrls(new Set(favorites.map((fav) => fav.url)));
        }
      } catch (err) {
        if (isMounted) {
          setActionMessage(err.message || "Failed to load your favorites");
        }
      }
    };

    loadFavorites();
    return () => {
      isMounted = false;
    };
  }, [currentUser]);

  // מוסיף או מסיר תמונה מהמועדפים של המשתמש המחובר ומעדכן את ה-state המקומי מיד
  const handleToggleLike = async (url) => {
    if (!currentUser?._id) {
      window.alert("Please log in from the top navbar to like dog photos.");
      return;
    }

    setActionMessage("");
    try {
      const result = await toggleFavorite(currentUser._id, url);
      setLikedUrls((prev) => {
        const next = new Set(prev);
        if (result.liked) {
          next.add(url);
        } else {
          next.delete(url);
        }
        return next;
      });
    } catch (err) {
      setActionMessage(err.message || "Failed to update favorite");
    }
  };

  return (
    <div className="gallery-layout">
      <BreedSidebar activeBreed={breed} />

      <section className="gallery-content">
        <h1 style={{ textTransform: "capitalize" }}>Breed Gallery: {breed}</h1>

        {actionMessage && <p style={{ color: "#dc2626" }}>{actionMessage}</p>}
        {loadingImages && <p>Loading {breed} photos...</p>}
        {imagesError && <p style={{ color: "#dc2626" }}>{imagesError}</p>}

        {!loadingImages && !imagesError && (
          <div className="dog-grid">
            {images.map((url) => (
              <DogCard
                key={url}
                url={url}
                isLiked={likedUrls.has(url)}
                onToggleLike={handleToggleLike}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
