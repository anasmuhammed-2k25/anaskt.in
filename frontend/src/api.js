const configuredApiUrl = import.meta.env.VITE_API_URL;

export const API_URL = (
  configuredApiUrl ||
  (import.meta.env.PROD
    ? "https://anaskt-in.vercel.app"
    : "http://localhost:5000")
).replace(/\/+$/, "");

// Include same-site or cross-site cookies when the backend uses cookie auth.
export const apiFetch = (url, options = {}) =>
  fetch(url, { credentials: "include", ...options });
