import api from "./api";

export const login = async (email, password) => {
  const res = await api.post("/account/login", { email, password });
  return res.data;
};

export const verify2FAEmail = async (email, code) => {
  const res = await api.post("/account/login/2fa/email/verify", {
    email,
    code: code.trim()
  });
  return res.data;
}; 