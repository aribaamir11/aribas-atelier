import axios from "axios";
import { API_BASE_URL } from "./config";

const API = axios.create({
  baseURL: `${API_BASE_URL}/api/auth`,
});

// SIGNUP
export const signupUser = (data) => API.post("/signup", data);

// LOGIN
export const loginUser = (data) => API.post("/login", data);