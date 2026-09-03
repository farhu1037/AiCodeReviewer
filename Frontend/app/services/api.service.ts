import axios from "axios";
import { useAuthStore } from "~/stores/auth.store";


const config = useRuntimeConfig();
const API_BASE_URL = config.public.apiBase;

const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true
});

api.interceptors.request.use((config) => {
    const authStore = useAuthStore();

    if (authStore.token) {
        config.headers.Authorization = `Bearer ${authStore.token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            originalRequest &&
            !originalRequest._retry &&
            !originalRequest.url?.includes("/refresh") &&
            !originalRequest.url?.includes("/login") &&
            !originalRequest.url?.includes("/register")
        ) {
            originalRequest._retry = true;

            try {
                const response = await axios.get(`${API_BASE_URL}/api/auth/refresh`, {
                    withCredentials: true
                });

                const authStore = useAuthStore();
                authStore.token = response.data.accessToken;

                originalRequest.headers.Authorization = `Bearer ${authStore.token}`;

                return api(originalRequest);
            } catch (refreshError) {
                const authStore = useAuthStore();
                authStore.logout();

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;