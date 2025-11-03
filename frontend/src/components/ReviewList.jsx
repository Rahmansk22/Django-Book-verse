import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ReviewList({ bookId }) {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/reviews/?book=${bookId}`)
      .then((res) => setReviews(res.data));
  }, [bookId]);

  return (
    <div className="space-y-4">
      {reviews.length ? (
        reviews.map((r) => (
          <div
            key={r.id}
            className="bg-gray-50 border rounded-lg p-4 shadow-sm"
          >
            <p className="text-gray-700 mb-2">{r.comment}</p>
            <p className="text-yellow-500 font-semibold">⭐ {r.rating}/5</p>
          </div>
        ))
      ) : (
        <p className="text-gray-500 italic">No reviews yet.</p>
      )}
    </div>
  );
}
