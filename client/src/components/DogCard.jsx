/*
 * בעלים: חבר צוות 2 (Frontend Core & Gallery)
 * תפקיד הקובץ: כרטיס תמונת כלב לשימוש חוזר בכל הגלריות באתר (גלריה, מועדפים, ומועדפי משתמש אחר).
 * קשרים: משמש את GalleryPage.jsx (חבר צוות 2) וישמש את FavoritesPage.jsx / UserFavoritesPage.jsx (חבר צוות 3).
 */

// הפרדת הכרטיס לקומפוננטה משותפת מונעת שכפול קוד ומאפשרת הזרקת כפתור נוסף (extraAction) בעמוד המועדפים
export default function DogCard({ url, imageUrl, isLiked = false, onToggleLike, extraAction }) {
  const imgSrc = url || imageUrl;

  return (
    <article className="dog-card">
      <div className="dog-card-image-placeholder">
        {imgSrc ? <img src={imgSrc} alt="Dog" loading="lazy" /> : <span>No image</span>}
      </div>

      <div className="dog-card-actions">
        {/* כפתור הלייק מעביר את כתובת התמונה אל onToggleLike ומציג חיווי ברור למצב הלייק */}
        <button
          type="button"
          onClick={() => onToggleLike && onToggleLike(imgSrc)}
          style={{
            backgroundColor: isLiked ? "#ef4444" : "#e2e8f0",
            color: isLiked ? "#ffffff" : "#0f172a",
            border: "none",
            borderRadius: "6px",
            padding: "6px 12px",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          {isLiked ? "♥ Unlike" : "♡ Like"}
        </button>

        {/* מאפשר לעמוד FavoritesPage להוסיף כפתור "Make profile picture" בלי לשנות את הכרטיס */}
        {extraAction}
      </div>
    </article>
  );
}
