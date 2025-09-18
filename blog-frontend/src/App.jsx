import { Routes, Route, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API, { getCurrentUser } from "./api";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Blogs from "./pages/Blogs";
import CreateBlog from "./pages/CreateBlog";
import EditBlog from "./pages/EditBlog";
import AdminDashboard from "./pages/AdminDashboard";

export default function App() {
  const [user, setUser] = useState(null);

  // useNavigate should be called inside a component rendered under BrowserRouter
  const NavigateWrapper = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
      localStorage.removeItem("token");
      setUser(null);
      navigate("/login");
    };

    return (
      <div>
        <nav className="navbar">
          <Link to="/">Blogs</Link>
          {user && <Link to="/create">New Blog</Link>}
          {!user && <Link to="/login">Login</Link>}
          {!user && <Link to="/register">Register</Link>}
          {user && user.is_staff && <Link to="/admin-dashboard">Admin</Link>}
          {user && <button onClick={handleLogout}>Logout</button>}
        </nav>

        <Routes>
          <Route path="/" element={<Blogs user={user} />} />
          <Route path="/create" element={<CreateBlog />} />
          <Route path="/edit/:id" element={<EditBlog />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    );
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getCurrentUser();
        setUser(data);
      } catch {
        setUser(null);
      }
    };
    fetchUser();
  }, []);

  return <NavigateWrapper />;
}
