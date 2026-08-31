import { defineStore } from "pinia";
import api from "~/services/api.service";

export const useAuthStore = defineStore("auth", () => {
    const user = ref<any>(null);
    const isLoading = ref(false);  
    const token = ref<null | string>(null);
    const initialized = ref(false);

    const initialize = async () => {
        try {
            const response = await api.get("/api/auth/refresh");
            token.value = response.data.accessToken;

            const profile = await api.get("/api/auth/user");
            user.value = profile.data.user;
        } catch {
            token.value = null;
            user.value = null;
        } finally {
            initialized.value = true;
        }
    };

    const setAuth = (userData: any, accessToken: string) => {
        user.value = userData;
        token.value = accessToken;
        initialized.value = true;
    };

    const logout = () => {
        token.value = null;
        user.value = null;
        initialized.value = true;
    };

    return { user, isLoading, token, initialized, initialize, setAuth, logout };
});