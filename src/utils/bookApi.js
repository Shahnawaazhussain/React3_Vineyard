export const BOOK_API_BASE = 'https://www.googleapis.com/books/v1/volumes';
const FAVORITES_KEY = 'favoriteBooks';

export function normalizeVolume(volume) {
  const info = volume.volumeInfo || {};
  const thumbnail = info.imageLinks?.thumbnail || info.imageLinks?.smallThumbnail || '';
  return {
    id: volume.id,
    title: info.title || 'Untitled',
    authors: info.authors || ['Unknown author'],
    description: info.description || 'No description available.',
    thumbnail: thumbnail.replace('http://', 'https://'),
    publisher: info.publisher || 'Unknown publisher',
    publishedDate: info.publishedDate || 'Unknown date',
    categories: info.categories || [],
    pageCount: info.pageCount || 0,
    previewLink: info.previewLink || '',
  };
}

export function getFavoriteIds() {
  try {
    const stored = localStorage.getItem(FAVORITES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveFavoriteIds(ids) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
}

export function addFavoriteId(id) {
  const ids = getFavoriteIds();
  if (!ids.includes(id)) {
    ids.push(id);
    saveFavoriteIds(ids);
  }
}

export function removeFavoriteId(id) {
  const ids = getFavoriteIds().filter((favoriteId) => favoriteId !== id);
  saveFavoriteIds(ids);
}

export function isFavoriteId(id) {
  return getFavoriteIds().includes(id);
}
