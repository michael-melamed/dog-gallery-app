/*
 * בעלים: חבר צוות 2 (Frontend Core & Gallery)
 * תפקיד הקובץ: תפריט הצד בגלריה המציג את שמות הגזעים ומאפשר מעבר בין גזעים.
 * קשרים: מוצג בתוך GalleryPage.jsx ובשכבה 2 יקרא ל-fetchAllBreeds מתוך services/api.js.
 */

import { Link } from "react-router-dom";

// רשימת גזעים קשיחה זמנית לשכבה 1 כדי שנוכל לבדוק את הניווט בין גזעים לפני חיבור ה-API
const SAMPLE_BREEDS = ["hound", "beagle", "husky", "pug", "retriever"];

// מציג רשימת קישורים אל /gallery/:breed ומדגיש את הגזע הפעיל כרגע
export default function BreedSidebar({ activeBreed }) {
  // [LAYER 2] החלף את SAMPLE_BREEDS ב-useState + useEffect הטוען את כל הגזעים מ-Dog CEO API

  return (
    <aside className="breed-sidebar">
      <h3>Breeds</h3>
      <ul>
        {SAMPLE_BREEDS.map((breed) => (
          <li key={breed}>
            <Link
              to={`/gallery/${breed}`}
              className={breed === activeBreed ? "active-breed" : ""}
            >
              {breed}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
