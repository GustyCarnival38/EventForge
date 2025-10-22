import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001/api",
  headers: { "Content-Type": "application/json" },
});

async function registerUser({ email, password }) {
  try {
    const res = await api.post("/auth/register", { email, password });
    return { success: true, data: res.data };
  } catch (error) {
    const errorMessage =
      error.response?.data?.error || "Произошла ошибка, попробуйте снова";
    return { success: false, error: errorMessage };
  }
}

async function loginUser({ email, password }) {
  try {
    const res = await api.post("/auth/login", { email, password });
    return {
      success: true,
      data: {
        token: res.data.token,
        user: res.data.user,
        message: res.data.message,
      },
    };
  } catch (error) {
    const errorMessage =
      error.response?.data?.error || "Произошла ошибка, попробуйте снова";
    return { success: false, error: errorMessage };
  }
}

async function getProfile(token) {
  console.log("Sending token:", token);
  try {
    const res = await api.get("/profile", {
      headers: { Authorization: `Bearer ${token}` },
    });
    console.log("getProfile response:", res.data);
    return {
      success: true,
      data: { user: res.data.user, events: res.data.events },
    };
  } catch (error) {
    console.error("getProfile error:", error);
    const errorMessage =
      error.response?.data?.error || "Произошла ошибка, попробуйте снова";
    return { success: false, error: errorMessage };
  }
}

async function updateProfile(token, name, description) {
  console.log("Sending token:", token);
  try {
    const res = await api.put(
      "/profile",
      { name, description },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    console.log("updateProfile response:", res.data);
    return {
      success: true,
      data: { user: res.data.user },
    };
  } catch (error) {
    console.error("updateProfile error:", error);
    const errorMessage =
      error.response?.data?.error || "Произошла ошибка, попробуйте снова";
    return { success: false, error: errorMessage };
  }
}
export { registerUser, loginUser, getProfile, updateProfile };
