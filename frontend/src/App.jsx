import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import BookList from "./components/BookList";
import BookDetails from "./components/BookDetails";
import BookForm from "./components/BookForm";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Navbar */}
      <header className="bg-white text-white shadow-lg ">
        <nav className="flex justify-between items-center px-6 py-4 mr-16">
          <h1 className="text-2xl font-bold tracking-wide text-blue-600">📖 BookVerse</h1>
          <div className="space-x-8">
            <Link to="/" className="hover:text-yellow-300 transition">
              Home
            </Link>
            <Link to="/books" className="hover:text-yellow-300 transition">
              Books
            </Link>
            <Link to="/add-book" className="hover:text-yellow-300 transition">
              Add Book
            </Link>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-grow bg-white p-10 ">
        <Routes >
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<BookList />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/add-book" element={<BookForm />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="text-center py-4 bg-indigo-700 text-white">
        © {new Date().getFullYear()} BookVerse. All rights reserved.
      </footer>
    </div>
  );
}
