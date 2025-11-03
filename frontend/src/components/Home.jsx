import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    
    <div className="max-w-3xl mx-auto text-center py-20 px-10 bg-gradient-to-br from-indigo-100 via-white to-indigo-200 rounded-xl shadow-md">
     

      <h1 className="text-5xl font-extrabold text-indigo-700 mb-4 ">📚 Welcome to BookVerse</h1>
      <p className="text-gray-700 mb-8 text-lg">
        Discover, review, and manage your favorite books easily.
      </p>
      <Link
        to="/books"
        className="bg-indigo-100 text-white px-8 py-3 rounded-lg text-lg hover:bg-white transition "
      >
        Explore Books
      </Link>
    </div>
  );
}
