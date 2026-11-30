/*
 * בעלים: חבר צוות 3 (Frontend Social & Profile)
 * תפקיד הקובץ: עמוד המועדפים (/favorites) שיציג את התמונות שהמשתמש המחובר אהב וכפתור "Make profile picture".
 * קשרים: מוגדר ב-App.jsx, ישתמש ב-DogCard (חבר צוות 2) ובפונקציות המועדפים/פרופיל ב-services/api.js.
 */

// מציג את שלד עמוד המועדפים של המשתמש המחובר
export default function FavoritesPage({ currentUser, setCurrentUser }) {
  void setCurrentUser;

  // [LAYER 3] הוסף useState + useEffect לשליפת המועדפים של currentUser._id
  // [LAYER 3] הצג כל תמונה ב-DogCard והעבר דרך extraAction כפתור "Make profile picture"

  return (
    <section className="favorites-page">
      <h1>My Favorites</h1>
      {currentUser ? (
        <p>TODO [LAYER 3]: Show favorite dogs for {currentUser.username}.</p>
      ) : (
        <p>TODO [LAYER 3]: Log in from the top navbar to view your favorite dog photos.</p>
      )}
    </section>
  );
}
