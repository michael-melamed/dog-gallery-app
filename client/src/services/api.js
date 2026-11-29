/*
 * בעלים: חבר צוות 2 (Frontend Core & Gallery)
 * תפקיד הקובץ: מרכז את כל קריאות הרשת של צד הלקוח — הן לשרת המקומי (Backend) והן ל-Dog CEO API.
 * קשרים: ישמש את App.jsx, Navbar.jsx, BreedSidebar.jsx, GalleryPage.jsx ואת עמודי חבר צוות 3 בשכבות הבאות.
 */

// כתובות הבסיס של השרת שלנו ושל ה-API החיצוני כדי למנוע חזרה על URL-ים בכל קומפוננטה
export const API_BASE_URL = "http://localhost:5000/api";
export const DOG_API_BASE_URL = "https://dog.ceo/api";

// --- Dog CEO API Stubs ---

// שולף את רשימת כל גזעי הכלבים עבור התפריט הצידי (BreedSidebar)
export async function fetchAllBreeds() {
  // [LAYER 2] בצע fetch אל `${DOG_API_BASE_URL}/breeds/list/all` והחזר מערך שמות גזעים
  return [];
}

// שולף תמונות של כלבים עבור גזע ספציפי (GalleryPage)
export async function fetchDogsByBreed(breed) {
  // [LAYER 2] בצע fetch אל `${DOG_API_BASE_URL}/breed/${breed}/images` והחזר מערך URL-ים
  void breed;
  return [];
}

// --- Backend Users API Stubs ---

// מתחבר עם שם משתמש (או יוצר משתמש חדש אוטומטית בשרת אם אינו קיים)
export async function loginUser(username) {
  // [LAYER 2] שלח POST אל `${API_BASE_URL}/users/login` עם `{ username }`
  void username;
  return null;
}

// שולף את רשימת כל המשתמשים עבור עמוד הקהילה (/users)
export async function fetchUsers() {
  // [LAYER 3] שלח GET אל `${API_BASE_URL}/users`
  return [];
}

// שולף פרטי משתמש בודד לפי מזהה עבור עמוד המועדפים של משתמש אחר (/users/:user_id)
export async function fetchUserById(userId) {
  // [LAYER 3] שלח GET אל `${API_BASE_URL}/users/${userId}`
  void userId;
  return null;
}

// מעדכן את תמונת הפרופיל של המשתמש המחובר ("Make profile picture")
export async function updateProfilePicture(userId, profilePicture) {
  // [LAYER 3] שלח PATCH אל `${API_BASE_URL}/users/${userId}/profile-picture`
  void userId;
  void profilePicture;
  return null;
}

// --- Backend Favorites API Stubs ---

// שולף את כל התמונות שאהב משתמש מסוים
export async function fetchUserFavorites(userId) {
  // [LAYER 2] שלח GET אל `${API_BASE_URL}/favorites/${userId}`
  void userId;
  return [];
}

// מוסיף או מסיר תמונה מהמועדפים של המשתמש המחובר (Toggle)
export async function toggleFavorite(userId, url) {
  // [LAYER 2] שלח POST אל `${API_BASE_URL}/favorites/toggle` עם `{ user_id: userId, url }`
  void userId;
  void url;
  return null;
}
