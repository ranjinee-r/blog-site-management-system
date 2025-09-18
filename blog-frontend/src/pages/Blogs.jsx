import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

export default function Blogs({ user }) {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    API.get("blogs/").then((res) => setBlogs(res.data));
  }, []);

  const handleDelete = async (id) => {
    await API.delete(`blogs/${id}/`);
    setBlogs(blogs.filter((b) => b.id !== id));
  };

  return (
    <div>
      <h2>All Blogs</h2>
      {blogs.map((blog) => (
        <div key={blog.id} className="blog-card">
          <h3>{blog.title}</h3>
          <p>{blog.content}</p>
          <small>By {blog.author.username}</small>
          {user && (user.id === blog.author.id || user.is_staff) && (
            <>
              <Link to={`/edit/${blog.id}`} className="edit-button">Edit</Link>
              <button onClick={() => handleDelete(blog.id)} className="delete-button">Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
