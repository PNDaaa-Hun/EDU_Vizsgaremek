import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL + "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔐 TOKEN automatikus hozzáadása minden kéréshez
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // ide mented login után

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// 🔁 Globális response error kezelés (pl 401)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error("Nincs jogosultság vagy lejárt token");
      // opcionálisan:
      // localStorage.removeItem("token");
      // window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export async function register(form, role) {
  try {
    const res = await api.post(`/account/register?roles=${role}`, form);
    return res.data;
  } catch (err) {
    if (err.response?.data) {
      // ha string
      if (typeof err.response.data === "string") {
        throw err.response.data;
      }

      // ha object
      if (err.response.data.errors) {
        const messages = Object.values(err.response.data.errors)
          .flat()
          .join(" | ");
        throw messages;
      }

      // fallback
      throw JSON.stringify(err.response.data);
    }

    throw "Hálózati hiba";
  }
}

export default api;