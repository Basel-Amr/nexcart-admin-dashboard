import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.trim();

if (!API_BASE_URL) {
  throw new Error(
    "Missing VITE_API_BASE_URL. Please configure it in your .env file.",
  );
}

let authToken = null;

/**
 * Central Axios client for the NexCart API.
 *
 * Uses the configured API URL and supports cookie-based
 * and bearer-token authentication.
 */
export const api = axios.create({
  baseURL: API_BASE_URL.replace(/\/+$/, ""),
  timeout: 15000,
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
});

// Attach the JWT to protected API requests.
api.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.set("Authorization", `Bearer ${authToken}`);
  } else {
    config.headers.delete("Authorization");
  }

  return config;
});

/**
 * Sets or clears the in-memory JWT.
 *
 * @param {string|null} token JWT or null.
 */
export function setAuthToken(token) {
  if (token !== null && typeof token !== "string") {
    throw new TypeError("The authentication token must be a string or null.");
  }

  authToken = token?.trim() || null;

  if (authToken) {
    sessionStorage.setItem("nexcart-token", authToken);
  } else {
    sessionStorage.removeItem("nexcart-token");
  }
}
