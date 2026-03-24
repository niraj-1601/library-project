import { Link } from "react-router-dom";
import books from "../data/books";

function Home() {
  return (
  <div className="container">
    <h1>📚 Online Library</h1>

    <h2>Browse Categories</h2>

    <div className="grid">
      <Link to="/books/Fiction" className="card">Fiction</Link>
      <Link to="/books/Fantasy" className="card">Fantasy</Link>
      <Link to="/books/Self-Help" className="card">Self-Help</Link>
      <Link to="/books/Finance" className="card">Finance</Link>
      <Link to="/books/Sci-Fi" className="card">Sci-Fi</Link>
      <Link to="/books/Non-Fiction" className="card">Non-Fiction</Link>
    </div>

    <h2>Popular Books</h2>

    <div className="grid">
      {books.slice(0, 6).map((book) => (
        <div className="card" key={book.id}>
          <h3>{book.title}</h3>
          <p>{book.author}</p>
          <Link to={`/book/${book.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  </div>
);
}

export default Home;