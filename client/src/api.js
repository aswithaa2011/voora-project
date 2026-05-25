import axios from "axios";

const API = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL?.trim() ||
    "https://voora-project.onrender.com/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;
