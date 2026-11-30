/*
 * בעלים: חבר צוות 2 (Frontend Core & Gallery)
 * תפקיד הקובץ: עמוד הבית הראשי (/) המברך את המשתמש ומציג גישה מהירה לגלריית הכלבים.
 * קשרים: מוגדר בנתיב "/" בתוך App.jsx ומקבל את currentUser כ-prop.
 */

import { Link } from "react-router-dom";

// עמוד נחיתה פשוט המאמת שהאפליקציה והניתוב עובדים בצורה תקינה
export default function HomePage({ currentUser }) {
  return (
    <section className="home-page">
      <h1>Welcome to Dog Photos App</h1>
      <p>
        {currentUser
          ? `Hello, ${currentUser.username}!`
          : "Explore dog photos by breed, like your favorites, and discover other users."}
      </p>
      <p>
        <Link to="/gallery/hound">Go to Gallery</Link>
      </p>
      {/* [LAYER 2] ניתן להוסיף כאן תצוגת תמונות אקראיות או קיצורי דרך לעמודי האתר */}
    </section>
  );
}
