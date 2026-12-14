/*
 * בעלים: חבר צוות 2 (Frontend Core & Gallery)
 * תפקיד הקובץ: עמוד הבית הראשי (/) — לובי גלריית הכלבים המזמין עם תצוגת גזעים חיה וניווט מהיר.
 * קשרים: מוגדר בנתיב "/" בתוך App.jsx ומקבל את currentUser כ-prop.
 */

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchDogsByBreed } from "../services/api.js";

const SHOWCASE_BREEDS = ["retriever", "corgi", "beagle", "husky"];
const QUICK_BREEDS = [
  "hound",
  "retriever",
  "corgi",
  "beagle",
  "poodle",
  "husky",
  "boxer",
  "dachshund",
];

function formatBreedName(breed) {
  return breed.charAt(0).toUpperCase() + breed.slice(1);
}

// לובי כניסה חמים לגלריית הכלבים המשרת חובבי כלבים, מבקרים סקרנים ואנשי מקצוע
export default function HomePage({ currentUser }) {
  const [avatarError, setAvatarError] = useState(false);
  const [showcasePhotos, setShowcasePhotos] = useState({});
  const [showcaseLoading, setShowcaseLoading] = useState(true);
  const [failedShowcaseImages, setFailedShowcaseImages] = useState({});

  useEffect(() => {
    setAvatarError(false);
  }, [currentUser?.profilePicture]);

  useEffect(() => {
    let isMounted = true;

    const loadShowcase = async () => {
      const results = await Promise.allSettled(
        SHOWCASE_BREEDS.map(async (breed) => {
          const photos = await fetchDogsByBreed(breed, 1);
          return {
            breed,
            url: Array.isArray(photos) && photos.length > 0 ? photos[0] : "",
          };
        })
      );

      if (!isMounted) return;

      const nextPhotos = {};
      results.forEach((result, index) => {
        const breed = SHOWCASE_BREEDS[index];
        nextPhotos[breed] =
          result.status === "fulfilled" && result.value.url ? result.value.url : "";
      });

      setShowcasePhotos(nextPhotos);
      setFailedShowcaseImages({});
      setShowcaseLoading(false);
    };

    loadShowcase();

    return () => {
      isMounted = false;
    };
  }, []);

  const displayName = currentUser?.username?.trim() || "Dog Lover";
  const userInitial = displayName.charAt(0).toUpperCase();
  const showAvatarImage = Boolean(currentUser?.profilePicture && !avatarError);

  return (
    <section className="home-page">
      <div className="home-hero">
        {currentUser ? (
          <div className="home-user-welcome">
            {showAvatarImage ? (
              <img
                src={currentUser.profilePicture}
                alt={`${displayName}'s profile`}
                className="home-user-avatar"
                onError={() => setAvatarError(true)}
              />
            ) : (
              <div className="home-user-avatar home-user-avatar-fallback" aria-hidden="true">
                {userInitial}
              </div>
            )}
            <span>
              Welcome back, <strong>{displayName}</strong>
            </span>
            <Link to="/favorites">View Favorites</Link>
          </div>
        ) : (
          <span className="home-eyebrow">Dog Gallery</span>
        )}

        <h1>Discover Every Breed</h1>
        <p className="home-lead">
          Explore 90+ dog breeds, save your favorites, and browse community picks.
        </p>

        <div className="home-actions">
          <Link to="/gallery/hound" className="home-cta-primary">
            Explore Gallery
          </Link>
          <Link to="/favorites" className="home-cta-secondary">
            My Favorites
          </Link>
        </div>
      </div>

      <section className="home-showcase" aria-label="Live gallery wall preview">
        <div className="home-showcase-header">
          <h2>Today&rsquo;s Portraits</h2>
        </div>

        <div className="home-showcase-grid">
          {SHOWCASE_BREEDS.map((breed) => {
            const label = formatBreedName(breed);
            const photoUrl = showcasePhotos[breed];
            const showFallback =
              showcaseLoading || !photoUrl || Boolean(failedShowcaseImages[breed]);

            return (
              <Link key={breed} to={`/gallery/${breed}`} className="home-showcase-card">
                <div className="home-showcase-frame">
                  {showFallback ? (
                    <div className="home-showcase-fallback" aria-hidden="true">
                      <span>{label}</span>
                    </div>
                  ) : (
                    <img
                      src={photoUrl}
                      alt={`${label} dog portrait`}
                      loading="lazy"
                      onError={() =>
                        setFailedShowcaseImages((prev) => ({
                          ...prev,
                          [breed]: true,
                        }))
                      }
                    />
                  )}
                </div>
                <div className="home-showcase-label">
                  <strong>{label}</strong>
                  <span aria-hidden="true">&rarr;</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="home-breeds" aria-label="Quick breed shortcuts">
        <h2>Popular Breeds</h2>
        <div className="home-breeds-list">
          {QUICK_BREEDS.map((breed) => (
            <Link key={breed} to={`/gallery/${breed}`} className="home-breed-chip">
              {formatBreedName(breed)}
            </Link>
          ))}
        </div>
      </section>

      <section className="home-pathways" aria-label="Gallery destinations">
        <Link to="/gallery/hound" className="home-pathway-card">
          <h3>90+ Breeds</h3>
          <p>Browse portraits by breed.</p>
          <span>Open gallery &rarr;</span>
        </Link>

        <Link to="/favorites" className="home-pathway-card">
          <h3>Your Favorites</h3>
          <p>Save dogs and pick your profile avatar.</p>
          <span>My favorites &rarr;</span>
        </Link>

        <Link to="/users" className="home-pathway-card">
          <h3>Community</h3>
          <p>See collections from other members.</p>
          <span>Browse users &rarr;</span>
        </Link>
      </section>
    </section>
  );
}
