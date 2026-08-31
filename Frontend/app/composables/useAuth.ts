import { storeToRefs } from "pinia";
import { login, register, logout } from "~/services/auth.service";
import { useAuthStore } from "~/stores/auth.store";

export const useAuth = () => {
    const authStore = useAuthStore();
    const { user, isLoading, token } = storeToRefs(authStore);

    const handleRegister = async ({ username, email, password }: { username: string; email: string; password: string }) => {
        isLoading.value = true;
        try {
            const response = await register(username, email, password);
            authStore.setAuth(response.user, response.accessToken);
            return { success: true, message: response.message };
        } catch (error: any) {
            const message = error.response?.data?.message || "Registration failed";
            return { success: false, message };
        } finally {
            isLoading.value = false;
        }
    };

    const handleLogin = async ({ email, password }: { email: string; password: string }) => {
        isLoading.value = true;
        try {
            const response = await login(email, password);
            authStore.setAuth(response.user, response.accessToken);
            return { success: true, message: response.message };
        } catch (error: any) {
            const message = error.response?.data?.message || "Login failed";
            return { success: false, message };
        } finally {
            isLoading.value = false;
        }
    };

    const handleLogout = async () => {
        isLoading.value = true;
        try {
            await logout();
            authStore.logout();
            return { success: true };
        } catch (error: any) {
            authStore.logout();
            const message = error.response?.data?.message || "Logout failed";
            return { success: false, message };
        } finally {
            isLoading.value = false;
        }
    };

    return { user, isLoading, handleRegister, handleLogin, handleLogout };
};