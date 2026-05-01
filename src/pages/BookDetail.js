import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import CustomButton from '../components/CustomButton';
import { BOOK_API_BASE, normalizeVolume, addFavoriteId, removeFavoriteId, isFavoriteId } from '../utils/bookApi';

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${BOOK_API_BASE}/${id}`);
        if (!response.ok) {
          throw new Error('Failed to load book details.');
        }
        const data = await response.json();
        setBook(normalizeVolume(data));
      } catch (err) {
        setError(err.message || 'Something went wrong while loading the book.');
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
    setFavorite(isFavoriteId(id));
  }, [id]);

  const handleFavoriteToggle = () => {
    if (!book) return;
    if (favorite) {
      removeFavoriteId(book.id);
      setFavorite(false);
    } else {
      addFavoriteId(book.id);
      setFavorite(true);
    }
  };

  if (loading) {
    return <p className="status-message">Loading details...</p>;
  }

  if (error) {
    return <p className="status-message error">{error}</p>;
  }

  if (!book) {
    return <p className="status-message">Book data not available.</p>;
  }

  return (
    <div className="page-container detail-page">
      <div className="detail-card">
        <img
          src={book.thumbnail || 'https://via.placeholder.com/150x220?text=No+Cover'}
          alt={book.title}
          className="detail-image"
        />
        <div className="detail-info">
          <h1>{book.title}</h1>
          <p className="detail-authors">By {book.authors.join(', ')}</p>
          <p className="detail-meta">
            <strong>Publisher:</strong> {book.publisher}
          </p>
          <p className="detail-meta">
            <strong>Published:</strong> {book.publishedDate}
          </p>
          <p className="detail-meta">
            <strong>Pages:</strong> {book.pageCount}
          </p>
          <p className="detail-description">{book.description}</p>
          <CustomButton onClick={handleFavoriteToggle} className="favorite-button">
            {favorite ? 'Remove from Favorites' : 'Add to Favorites'}
          </CustomButton>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;
