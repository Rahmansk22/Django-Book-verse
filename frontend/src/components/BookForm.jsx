import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function BookForm() {
  const [form, setForm] = useState({ title: "", author: "", description: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://127.0.0.1:8000/api/books/", form).then(() => navigate("/books"));
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl border border-indigo-300 shadow-[0_6px_25px_rgba(79,70,229,0.3)]">

      <h2 className="text-2xl font-bold mb-6 text-indigo-700">Add a New Book</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Book Title"
          required
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 bg-black text-white"
        />
        <input
          name="author"
          value={form.author}
          onChange={handleChange}
          placeholder="Author"
          required
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400  bg-black text-white"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          required
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400   bg-black text-white"
        />
        <button
          type="submit"
          className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Save Book
        </button>
      </form>
    </div>
  );
}
