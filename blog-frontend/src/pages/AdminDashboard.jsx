import { useEffect, useState } from "react";
import API from "../api";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    API.get("users/").then((res) => setUsers(res.data));
    API.get("blogs/").then((res) => setBlogs(res.data));
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <h3>Users</h3>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.username} - {u.email}</li>
        ))}
      </ul>

      <h3>All Blogs</h3>
      <ul>
        {blogs.map((b) => (
          <li key={b.id}>{b.title} by {b.author.username}</li>
        ))}
      </ul>
    </div>
  );
}
