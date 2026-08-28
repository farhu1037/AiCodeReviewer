import { storeToRefs } from "pinia";
import { login, register } from "~/services/auth.service";


export const useAuth = () => {
    const authStore = useAuthStore();
    const {user, isLoading, token} = storeToRefs(authStore)

    const handleRegister = async ({username, email, password}: {username: string, email: string, password: string}) => {
        isLoading.value = true;
        try{
            const response = await register(username, email, password);
            user.value = response.user;
            token.value = response.accessToken;
        } catch (error: any) {
            throw createError({
                statusCode: error.response?.status || 500,
                message: error.response?.data?.message || "Registration failed",
                fatal: false
            });
        } finally {
            isLoading.value = false;
        }
    }

    const handleLogin = async ({email, password}: {email: string, password: string}) => {
        isLoading.value = true;
        try {
            const response = await login(email, password);
            user.value = response.user;
            token.value = response.accessToken;
        } catch (error: any) {
            throw createError({
                statusCode: error.response?.status || 500,
                message: error.response?.data?.message || "Login failed",
                fatal: false
            });
        } finally {
            isLoading.value = false;
        }
    }

    return {user, isLoading, handleRegister, handleLogin}
}