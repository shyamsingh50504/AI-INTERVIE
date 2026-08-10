import axios from "axios";

const TOKEN_STORAGE_KEY = "token";

const authApi = axios.create({
  baseURL: "http://localhost:3000/api/auth",
  withCredentials: true,
});

// Attach JWT token from localStorage to every outgoing request.
authApi.interceptors.request.use(
  (config) => {
    const token = typeof window !== "undefined" ? localStorage.getItem(TOKEN_STORAGE_KEY) : null;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle unauthorized responses globally and redirect users to the login page.
authApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem(TOKEN_STORAGE_KEY);

      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

// Register a new user account.
export async function register({ username, email, password }) {
  try {
    const response = await authApi.post("/register", {
      username,
      email,
      password,
    });

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
}

// Authenticate a user with email and password.
export async function login({ email, password }) {
  try {
    const response = await authApi.post("/login", {
      email,
      password,
    });

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
}

// Log out the current user session.
export async function logout() {
  try {
    const response = await authApi.post("/logout");

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
}

// Fetch the currently authenticated user's profile.
export async function getMe() {
  try {
    const response = await authApi.get("/get-me");

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
}
