/*
 * בעלים: חבר צוות 2 (Frontend Core & Gallery)
 * תפקיד הקובץ: עמוד גלריית התמונות לפי גזע (/gallery/:breed) הכולל את תפריט הצד של הגזעים.
 * קשרים: מוגדר ב-App.jsx, מציג את BreedSidebar וישתמש ב-DogCard וב-services/api.js בשכבה 2.
 */

import { useParams } from "react-router-dom";
import BreedSidebar from "../components/BreedSidebar";

// קורא את שם הגזע מהכתובת (URL) ומציג את פריסת הגלריה עם תפריט הצד
export default function GalleryPage({ currentUser }) {
  // useParams שולף את הפרמטר הדינמי :breed מתוך הנתיב /gallery/:breed
  const { breed } = useParams();
  void currentUser;

  // [LAYER 2] הוסף useState + useEffect לשליפת תמונות הגזע מ-fetchDogsByBreed והצגתן עם DogCard

  return (
    <div className="gallery-layout">
      <BreedSidebar activeBreed={breed} />

      <section className="gallery-content">
        <h1>Breed Gallery: {breed}</h1>
        <div className="dog-grid">
          <p>TODO [LAYER 2]: Fetch and render photos for breed &quot;{breed}&quot;.</p>
        </div>
      </section>
    </div>
  );
}
