/*
 * בעלים: חבר צוות 3 (Frontend Social & Profile)
 * תפקיד הקובץ: עמוד המועדפים של משתמש אחר (/users/:user_id) שבו המשתמש המחובר יכול לסמן לייק גם על תמונות אלו.
 * קשרים: מוגדר ב-App.jsx, ישתמש ב-DogCard (חבר צוות 2) וב-fetchUserById / fetchUserFavorites / toggleFavorite ב-api.js.
 */

import { useParams } from "react-router-dom";

// קורא את מזהה המשתמש מה-URL כדי להציג את רשימת התמונות שהוא אהב
export default function UserFavoritesPage({ currentUser }) {
  // useParams שולף את :user_id מהנתיב /users/:user_id
  const { user_id } = useParams();
  void currentUser;

  // [LAYER 3] שלוף את פרטי המשתמש ואת המועדפים שלו לפי user_id, ואפשר למשתמש המחובר לסמן לייק באמצעות toggleFavorite

  return (
    <section className="user-favorites-page">
      <h1>User Favorites: {user_id}</h1>
      <p>
        TODO [LAYER 3]: Render liked photos for user &quot;{user_id}&quot; and let the logged-in
        user like them too.
      </p>
    </section>
  );
}
