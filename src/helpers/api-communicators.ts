import axios from "axios";

// Use your Render backend URL from .env
const API_URL = import.meta.env.VITE_API_URL;

export const loginUser = async (email: string, password: string) => {
  const res = await axios.post(`${API_URL}/user/login`, { email, password });
  if (res.status != 200) {
    throw new Error("Unable to login !!");
  }
  return res.data;
};

export const signupUser = async (name: string, email: string, password: string) => {
  const res = await axios.post(`${API_URL}/user/signup`, { name, email, password });
  if (res.status != 201) {
    throw new Error("Unable to Signup !!");
  }
  return res.data;
};

export const checkAuthStatus = async () => {
  const res = await axios.get(`${API_URL}/user/auth-status`);
  if (res.status != 200) {
    throw new Error("Unable to Authenticate !!");
  }
  return res.data;
};

export const sendChatRequest = async (message: string) => {
  const res = await axios.post(`${API_URL}/chat/new`, { message });
  if (res.status !== 200) {
    throw new Error("Unable to send chat");
  }
  return res.data;
};

export const getUserChats = async () => {
  const res = await axios.get(`${API_URL}/chat/all-chats`);
  if (res.status !== 200) {
    throw new Error("Unable to get all-chats");
  }
  return res.data;
};

export const deleteUserChats = async () => {
  const res = await axios.delete(`${API_URL}/chat/delete`);
  if (res.status !== 200) {
    throw new Error("Unable to delete chats");
  }
  return res.data;
};

export const logoutUser = async () => {
  const res = await axios.get(`${API_URL}/user/logout`);
  if (res.status !== 200) {
    throw new Error("Unable to logout user");
  }
  return res.data;
};
