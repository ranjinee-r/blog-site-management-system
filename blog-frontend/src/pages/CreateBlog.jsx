import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function CreateBlog() {
  const [form, setForm] = useState({ title: "", content: "" });
  const navigate = useNavigate();

  const handleCreate = async () => {
    await API.post("blogs/", form);
    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>Create Blog</h2>
      <input placeholder="Title" onChange={(e) => setForm({ ...form, title: e.target.value })} />
      <textarea placeholder="Content" onChange={(e) => setForm({ ...form, content: e.target.value })} />
      <button onClick={handleCreate}>Create</button>
    </div>
  );
}
