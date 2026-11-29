/*
 * בעלים: חבר צוות 2 (Frontend Core & Gallery)
 * תפקיד הקובץ: כרטיס תמונת כלב לשימוש חוזר בכל הגלריות באתר (גלריה, מועדפים, ומועדפי משתמש אחר).
 * קשרים: ישמש את GalleryPage.jsx (חבר צוות 2) ואת FavoritesPage.jsx / UserFavoritesPage.jsx (חבר צוות 3).
 */

// הפרדת הכרטיס לקומפוננטה משותפת מונעת שכפול קוד ומאפשרת הזרקת כפתור נוסף (extraAction) בעמוד המועדפים
export default function DogCard({ imageUrl, isLiked = false, onToggleLike, extraAction }) {
  return (
    <article className="dog-card">
      <div className="dog-card-image-placeholder">
        {imageUrl ? (
          <img src={imageUrl} alt="Dog" />
        ) : (
          <span>[LAYER 2: Dog Image]</span>
        )}
      </div>

      <div className="dog-card-actions">
        {/* כפתור הלייק יקרא ל-onToggleLike שיועבר מהעמוד המארח */}
        <button type="button" onClick={onToggleLike}>
          {isLiked ? "Unlike" : "Like"}
        </button>

        {/* מאפשר לעמוד FavoritesPage להוסיף כפתור "Make profile picture" בלי לשנות את הכרטיס */}
        {extraAction}
      </div>
    </article>
  );
}
