# `client/src/components/` — קומפוננטות ממשק משותפות (חבר צוות 2)

## קבצים בתיקייה
- `Navbar.jsx` — תפריט עליון קבוע בכל העמודים עם קישורי ניווט, טופס התחברות (`username` + `Login`) וכפתור `Logout`.
- `BreedSidebar.jsx` — תפריט צד בגלריה הטוען את כל שמות הגזעים מ-Dog CEO API ומדגיש את הגזע הפעיל.
- `DogCard.jsx` — כרטיס תמונת כלב לשימוש חוזר עם כפתור `Like`/`Unlike` ו-prop בשם `extraAction` עבור כפתורים נוספים בשכבה 3.

## סטטוס פיתוח
- [x] **שכבה 1:** שלד כל הקומפוננטות וה-props.
- [x] **שכבה 2:** חיבור מלא של `Navbar`, `BreedSidebar` ו-`DogCard`.
- [x] **שכבה 3:** שימוש חוזר ב-`DogCard` בעמודים `FavoritesPage` ו-`UserFavoritesPage`.
