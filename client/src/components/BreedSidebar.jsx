/*
 * בעלים: חבר צוות 2 (Frontend Core & Gallery)
 * תפקיד הקובץ: תפריט הצד בגלריה המציג את שמות כל הגזעים ומאפשר מעבר בין גזעים.
 * קשרים: מוצג בתוך GalleryPage.jsx וקורא ל-fetchAllBreeds מתוך services/api.js.
 */

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchAllBreeds } from "../services/api.js";

// טוען את רשימת כל הגזעים מ-Dog CEO API פעם אחת בעליית הקומפוננטה ומדגיש את הגזע הפעיל
export default function BreedSidebar({ activeBreed }) {
  const [breeds, setBreeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // שולף את רשימת הגזעים בעליית התפריט הצידי ושומר על מניעת עדכון state אחרי unmount
  useEffect(() => {
    let isMounted = true;

    const loadBreeds = async () => {
      setLoading(true);
      setError("");
      try {
        const list = await fetchAllBreeds();
        if (isMounted) {
          setBreeds(list);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Could not load breeds");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadBreeds();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <aside className="breed-sidebar">
      <h3>Breeds</h3>
      {loading && <p>Loading breeds...</p>}
      {error && <p style={{ color: "#dc2626" }}>{error}</p>}
      {!loading && !error && (
        <ul>
          {breeds.map((breed) => (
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
      )}
    </aside>
  );
}
