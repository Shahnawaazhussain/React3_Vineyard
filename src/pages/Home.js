import { useEffect, useState } from 'react';
import BookCard from '../components/BookCard';
import { BOOK_API_BASE, normalizeVolume } from '../utils/bookApi';

function Home() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [query, setQuery] = useState('programming');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${BOOK_API_BASE}?q=${encodeURIComponent(query)}&maxResults=30`);
        if (!response.ok) {
          throw new Error('Failed to fetch books from the API.');
        }
        const data = await response.json();
        setBooks((data.items || []).map(normalizeVolume));
      } catch (err) {
        setError(err.message || 'Something went wrong while loading books.');
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [query]);

  const handleSearch = (event) => {
    event.preventDefault();
    const value = searchTerm.trim() || 'programming';
    setQuery(value);
  };

  const displayedBooks = books.filter((book) => {
    if (!searchTerm.trim()) return true;
    const lowerTerm = searchTerm.toLowerCase();
    return (
      book.title.toLowerCase().includes(lowerTerm) ||
      book.authors.some((author) => author.toLowerCase().includes(lowerTerm))
    );
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Book Showcase</h1>
          <p>Search books by title or author, then click any book for details.</p>
        </div>
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search by title or author"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </form>
      </div>

      {loading && <p className="status-message">Loading...</p>}
      {error && <p className="status-message error">{error}</p>}
      {!loading && !error && displayedBooks.length === 0 && (
        <p className="status-message">No books found for this search.</p>
      )}

      <div className="book-grid">
        {displayedBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default Home;
