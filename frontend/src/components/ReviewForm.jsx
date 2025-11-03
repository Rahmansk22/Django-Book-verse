import React, { useState } from "react";
import axios from "axios";

export default function ReviewForm({ bookId }) {
  const [form, setForm] = useState({ comment: "", rating: 5 });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://127.0.0.1:8000/api/reviews/", { ...form, book: bookId }).then(() => {
      setForm({ comment: "", rating: 5 });
      window.location.reload();
    });
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <textarea
        name="comment"
        value={form.comment}
        onChange={handleChange}
        placeholder="Write your review..."
        required
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 bg-blue-900"
      />
      <select
        name="rating"
        value={form.rating}
        onChange={handleChange}
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 bg-blue-900"
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <option key={n} value={n}>
            {n} Stars
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
      >
        Submit Review
      </button>
    </form>
  );
}
