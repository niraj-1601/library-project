import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
      <Link to="/">Home</Link>
      <Link to="/books">Browse Books</Link>
      <Link to="/add">Add Book</Link>
    </nav>
  );
}

export default Navbar;