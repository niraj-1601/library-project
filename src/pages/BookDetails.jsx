import { useParams, Link } from "react-router-dom";
import books from "../data/books";

function BookDetails() {
  const { id } = useParams();
  const book = books.find((b) => b.id === parseInt(id));

  if (!book) return <h2>Book not found</h2>;

  return (
    <div>
      <h1>{book.title}</h1>
      <p><b>Author:</b> {book.author}</p>
      <p><b>Category:</b> {book.category}</p>
      <p><b>Rating:</b> {book.rating}</p>
      <p>{book.description}</p>

      <Link to="/books">⬅ Back to Browse</Link>
    </div>
  );
}

export default BookDetails;