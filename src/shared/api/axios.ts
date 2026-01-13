import axios from "axios"
console.log(import.meta.env);
const baseURL = import.meta.env.VITE_API_BASE_URL;

if (!baseURL) {
  console.error("VITE_API_BASE_URL is not set");
}

export const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});
