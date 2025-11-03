import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/books/").then((res) => setBooks(res.data));
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-semibold text-indigo-700 mb-6 text-center">All Books</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {books.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-5"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-2">{book.title}</h3>
            <p className="text-gray-600 mb-2">by {book.author}</p>
            <p className="text-yellow-500 font-semibold mb-3">⭐ {book.rating}/5</p>
            <Link
              to={`/books/${book.id}`}
              className="text-indigo-600 hover:underline font-medium"
            >
              View Details →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
