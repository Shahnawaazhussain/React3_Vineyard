import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="book-card-link">
      <div className="book-card">
        <img
          src={book.thumbnail || 'https://via.placeholder.com/128x192?text=No+Cover'}
          alt={book.title}
          className="book-image"
        />
        <div className="book-card-content">
          <h2>{book.title}</h2>
          <p>{book.authors.join(', ')}</p>
        </div>
      </div>
    </Link>
  );
}

export default BookCard;
