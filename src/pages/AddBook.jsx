import { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook } from "../redux/booksSlice";
import { useNavigate } from "react-router-dom";

function AddBook() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    rating: "",
    description: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (
      !form.title ||
      !form.author ||
      !form.category ||
      !form.rating ||
      !form.description
    ) {
      alert("All fields are required!");
      return;
    }

    dispatch(
      addBook({
        id: Date.now(),
        ...form,
        rating: parseFloat(form.rating)
      })
    );

    navigate("/books");
  };

  return (
  <div className="container">
    <h1>Add New Book 📚</h1>

    <form onSubmit={handleSubmit}>
      <input name="title" placeholder="Title" onChange={handleChange} /><br />
      <input name="author" placeholder="Author" onChange={handleChange} /><br />
      <input name="category" placeholder="Category" onChange={handleChange} /><br />
      <input name="rating" type="number" step="0.1" placeholder="Rating" onChange={handleChange} /><br />
      <textarea name="description" placeholder="Description" onChange={handleChange}></textarea><br />

      <button type="submit">Add Book</button>
    </form>
  </div>
);
}

export default AddBook;