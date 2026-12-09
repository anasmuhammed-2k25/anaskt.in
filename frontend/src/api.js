const PRODUCTION_API_URL = "https://anaskt-in.vercel.app";
const DEVELOPMENT_API_URL = "http://localhost:5000";

const configuredApiUrl = (import.meta.env.VITE_API_URL || "")
  .trim()
  .replace(/\/+$/, "");
const isLocalUrl = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(
  configuredApiUrl
);

export const API_URL = (
  import.meta.env.PROD
    ? configuredApiUrl && !isLocalUrl
      ? configuredApiUrl
      : PRODUCTION_API_URL
    : configuredApiUrl || DEVELOPMENT_API_URL
).replace(/\/+$/, "");

// Include same-site or cross-site cookies when the backend uses cookie auth.
export const apiFetch = (url, options = {}) =>
  fetch(url, { credentials: "include", ...options });
