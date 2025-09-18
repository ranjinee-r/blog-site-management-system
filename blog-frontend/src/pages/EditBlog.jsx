import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api";

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", content: "" });

  useEffect(() => {
    API.get(`blogs/${id}/`).then((res) => setForm(res.data));
  }, [id]);

  const handleUpdate = async () => {
    await API.put(`blogs/${id}/`, form);
    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>Edit Blog</h2>
      <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
      <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}
