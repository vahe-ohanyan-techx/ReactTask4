import { useState } from "react";
import { Navigate } from "react-router-dom";
import Header from "./Header";

const WriteArticle = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  if (!user) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const article = {
      id: Date.now(),
      title,
      content,
      createdAt: new Date().toISOString(),
    };

    const key = `articles_${user.id}`;
    const existing = JSON.parse(localStorage.getItem(key)) || [];

    localStorage.setItem(key, JSON.stringify([...existing, article]));

    setTitle("");
    setContent("");
    alert("Article saved!");
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-100 p-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white max-w-xl mx-auto p-6 rounded-xl shadow-md"
        >
          <h1 className="text-2xl font-semibold mb-4">Write Article</h1>

          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full mb-3 px-3 py-2 border rounded-md"
          />

          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows={6}
            className="w-full mb-4 px-3 py-2 border rounded-md"
          />

          <button
            type="submit"
            className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
          >
            Save Article
          </button>
        </form>
      </div>
    </>
  );
};

export default WriteArticle;
