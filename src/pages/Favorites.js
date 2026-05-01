import { useEffect, useState } from 'react';
import BookCard from '../components/BookCard';
import { BOOK_API_BASE, normalizeVolume, getFavoriteIds } from '../utils/bookApi';

function Favorites() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const favoriteIds = getFavoriteIds();
    if (favoriteIds.length === 0) {
      setBooks([]);
      return;
    }

    const fetchFavorites = async () => {
      setLoading(true);
      setError(null);
      try {
        const results = await Promise.allSettled(
          favoriteIds.map((favoriteId) =>
            fetch(`${BOOK_API_BASE}/${favoriteId}`).then((response) => {
              if (!response.ok) {
                throw new Error('Failed to fetch favorite book.');
              }
              return response.json();
            })
          )
        );

        const successfulBooks = results
          .filter((result) => result.status === 'fulfilled')
          .map((result) => normalizeVolume(result.value));

        setBooks(successfulBooks);
      } catch (err) {
        setError(err.message || 'Unable to load favorite books.');
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, []);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Favorites</h1>
          <p>Books you marked as favorites are shown here.</p>
        </div>
      </div>

      {loading && <p className="status-message">Loading favorites...</p>}
      {error && <p className="status-message error">{error}</p>}
      {!loading && !error && books.length === 0 && (
        <p className="status-message">No favorite books yet. Add some from the book details page.</p>
      )}

      <div className="book-grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default Favorites;
