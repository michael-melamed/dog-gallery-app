/*
 * בעלים: חבר צוות 3 (Frontend Social & Profile)
 * תפקיד הקובץ: עמוד רשימת כל המשתמשים (/users) שיציג שם משתמש ותמונת פרופיל עם קישור למועדפים שלהם.
 * קשרים: מוגדר ב-App.jsx, מקשר אל /users/:user_id וישתמש ב-fetchUsers מתוך services/api.js בשכבה 3.
 */

// מציג את שלד עמוד הקהילה שממנו ניתן להיכנס לגלריית המועדפים של כל משתמש
export default function UsersPage() {
  // [LAYER 3] הוסף useState + useEffect לקריאה ל-fetchUsers והצגת כרטיסי משתמשים עם Link אל /users/:user_id

  return (
    <section className="users-page">
      <h1>Users</h1>
      <p>TODO [LAYER 3]: Fetch and display all users (username + profilePicture).</p>
    </section>
  );
}
