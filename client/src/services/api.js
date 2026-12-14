/*
 * בעלים: חבר צוות 2 (Frontend Core & Gallery)
 * תפקיד הקובץ: מרכז את כל קריאות הרשת של צד הלקוח — הן לשרת המקומי (Backend) והן ל-Dog CEO API.
 * קשרים: משמש את App.jsx, Navbar.jsx, BreedSidebar.jsx, GalleryPage.jsx ואת עמודי חבר צוות 3 בשכבות הבאות.
 */

// כתובות הבסיס של השרת שלנו ושל ה-API החיצוני כדי למנוע חזרה על URL-ים בכל קומפוננטה
export const API_BASE_URL = "http://localhost:5000/api";
export const DOG_API_BASE_URL = "https://dog.ceo/api";

// פונקציית עזר המוודאת שהבקשה הצליחה (res.ok) וזורקת שגיאה קריאה אם השרת החזיר שגיאה
async function parseJsonResponse(res, fallbackMessage) {
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.message || fallbackMessage);
  }
  return data;
}

// --- Dog CEO API ---

// שולף את רשימת כל גזעי הכלבים הראשיים וממיין אותם אלפביתית עבור BreedSidebar
export async function fetchAllBreeds() {
  const res = await fetch(`${DOG_API_BASE_URL}/breeds/list/all`);
  const data = await parseJsonResponse(res, "Failed to load dog breeds");
  return Object.keys(data.message || {}).sort();
}

// שולף 12 תמונות אקראיות של כלבים עבור הגזע שנבחר ב-GalleryPage
export async function fetchDogsByBreed(breed) {
  const res = await fetch(`${DOG_API_BASE_URL}/breed/${encodeURIComponent(breed)}/images/random/12`);
  const data = await parseJsonResponse(res, `Failed to load photos for breed "${breed}"`);
  return Array.isArray(data.message) ? data.message : [];
}

// --- Backend Users API ---

// מתחבר עם שם משתמש (או יוצר משתמש חדש אוטומטית בשרת אם אינו קיים)
export async function loginUser(username, password) {
  const res = await fetch(`${API_BASE_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return parseJsonResponse(res, "Login failed");
}

export async function registerUser(username, password) {
  const res = await fetch(`${API_BASE_URL}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });
  return parseJsonResponse(res, "Registration failed");
}
// שולף את רשימת כל המשתמשים עבור עמוד הקהילה (/users)
export async function fetchUsers() {
  const res = await fetch(`${API_BASE_URL}/users`);
  return parseJsonResponse(res, "Failed to load users");
}

// שולף פרטי משתמש בודד לפי מזהה עבור עמוד המועדפים של משתמש אחר (/users/:user_id)
export async function fetchUserById(userId) {
  const res = await fetch(`${API_BASE_URL}/users/${encodeURIComponent(userId)}`);
  return parseJsonResponse(res, "Failed to load user details");
}

// מעדכן את תמונת הפרופיל של המשתמש המחובר ("Make profile picture")
export async function updateProfilePicture(userId, profilePicture) {
  const res = await fetch(
    `${API_BASE_URL}/users/${encodeURIComponent(userId)}/profile-picture`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profilePicture }),
    }
  );
  return parseJsonResponse(res, "Failed to update profile picture");
}

// --- Backend Favorites API ---

// שולף את כל התמונות שאהב משתמש מסוים מהשרת המקומי
export async function fetchUserFavorites(userId) {
  const res = await fetch(`${API_BASE_URL}/favorites/${encodeURIComponent(userId)}`);
  return parseJsonResponse(res, "Failed to load favorites");
}

// מוסיף או מסיר תמונה מהמועדפים של המשתמש המחובר (Toggle)
export async function toggleFavorite(userId, url) {
  const res = await fetch(`${API_BASE_URL}/favorites/toggle`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, url }),
  });
  return parseJsonResponse(res, "Failed to update favorite");
}
