import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import ReviewList from "./ReviewList";
import ReviewForm from "./ReviewForm";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/books/${id}/`).then((res) => setBook(res.data));
  }, [id]);

  if (!book) return <p>Loading...</p>;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-indigo-700 mb-2">{book.title}</h2>
      <p className="text-lg text-gray-700 mb-2">Author: {book.author}</p>
      <p className="text-gray-600 mb-4">{book.description}</p>
      <p className="text-yellow-500 font-semibold mb-4">⭐ Rating: {book.rating}</p>

      <hr className="my-6" />

      <h3 className="text-2xl font-semibold mb-3 text-indigo-700">Reviews</h3>
      <ReviewList bookId={id} />
      <ReviewForm bookId={id} />
    </div>
  );
}
