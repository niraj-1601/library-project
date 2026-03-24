import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {useSelector} from "react-redux";

function BrowseBooks() {
  const { category } = useParams();
  const [search, setSearch] = useState("");
  const booksData = useSelector((state) => state.books);

  let filteredBooks = category
    ? booksData.filter(
        (book) => book.category.toLowerCase() === category.toLowerCase()
      )
    : booksData;

  filteredBooks = filteredBooks.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Browse Books 📚</h1>

      <input
        type="text"
        placeholder="Search books"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      
        {filteredBooks.map((book) => (
         <div className="card" key={book.id}>
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <p>Category: {book.category}</p>

            <Link to={`/book/${book.id}`}>View Details</Link>
          </div>
        ))}
      
    </div>
  );
}

export default BrowseBooks;