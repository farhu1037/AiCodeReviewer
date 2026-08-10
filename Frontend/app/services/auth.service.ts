import axios from "axios";

const API_URL = "http://localhost:5000";

const api = axios.create({
    baseURL: API_URL,
    withCredentials: true
});

// Register user
export const register = async (username: string, email: string, password: string) => {
    const response = await api.post("/api/auth/register", { username, email, password });
    return response.data;
};

// Login user
export const login = async (email: string, password: string) => {
    const response = await api.post("/api/auth/login", { email, password });
    return response.data;
};

// Logout user
export const logout = async () => {
    const response = await api.post("/api/auth/logout");
    return response.data;
};  