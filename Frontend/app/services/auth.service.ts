import api from "./api.service.ts";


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
    const response = await api.get("/api/auth/logout");
    return response.data;
};  
