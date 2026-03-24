import { createSlice } from "@reduxjs/toolkit";
import initialBooks from "../data/books";

const booksSlice = createSlice({
  name: "books",
  initialState: initialBooks,
  reducers: {
    addBook: (state, action) => {
      state.unshift(action.payload); // add at beginning
    }
  }
});

export const { addBook } = booksSlice.actions;
export default booksSlice.reducer;