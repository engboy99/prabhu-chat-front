import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // ✅ SEND COOKIES
});

export const loginUser = async (email: string, password: string) => {
  const res = await api.post("/user/login", { email, password });
  return res.data;
};

export const signupUser = async (
  name: string,
  email: string,
  password: string
) => {
  const res = await api.post("/user/signup", { name, email, password });
  return res.data;
};

export const checkAuthStatus = async () => {
  const res = await api.get("/user/auth-status");
  return res.data;
};

export const sendChatRequest = async (message: string) => {
  const res = await api.post("/chat/new", { message });
  return res.data;
};

export const getUserChats = async () => {
  const res = await api.get("/chat/all-chats");
  return res.data;
};

export const deleteUserChats = async () => {
  const res = await api.delete("/chat/delete");
  return res.data;
};

export const logoutUser = async () => {
  const res = await api.get("/user/logout");
  return res.data;
};
