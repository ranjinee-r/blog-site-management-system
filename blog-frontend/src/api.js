import axios from "axios";

const API = axios.create({ baseURL: "http://127.0.0.1:8000/api/" });

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const getCurrentUser = async () => {
  const res = await API.get("/me/");
  return res.data;
};

export default API;
