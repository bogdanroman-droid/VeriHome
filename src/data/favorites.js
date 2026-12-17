// Favoritele: lista de id-uri ale anunțurilor marcate cu inimă, păstrată în localStorage,
// ca să rămână și după reîncărcarea paginii. Home și Favorite le citesc când se deschid
// și le scriu la fiecare schimbare; cum se vede un singur ecran o dată, ajunge atât.
// Când vine Pinia (Status 2), favoritele trec acolo (docs/architecture.md).

// Cheia sub care stau în localStorage (F12 > Application > Local Storage).
const STORAGE_KEY = "verihome-favorites"

// Întoarce tabloul de id-uri salvat, de exemplu [1, 4], sau [] dacă nu e nimic salvat.
export const loadFavoriteIds = function () {
  try {
    // localStorage păstrează doar text, deci tabloul e salvat ca JSON
    const ids = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(ids) ? ids : []
  } catch {
    // Textul salvat nu e JSON valid (modificat de mână, de exemplu): pornim de la zero
    return []
  }
}

// Salvează tabloul de id-uri, înlocuind ce era salvat înainte.
export const saveFavoriteIds = function (ids) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
}
