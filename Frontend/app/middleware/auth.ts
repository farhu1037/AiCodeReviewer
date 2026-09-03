import { useAuthStore } from "~/stores/auth.store";

export default defineNuxtRouteMiddleware(async (to, from) => {
    // Skip execution on server side to allow client hydration to send refresh token cookie
    if (import.meta.server) {
        return;
    }
    
    const authStore = useAuthStore();

    // Ensure auth state is initialized on client side before checking
    if (!authStore.initialized) {
        await authStore.initialize();
    }

    // If user is not logged in, redirect to login page
    if (!authStore.user) {
        return navigateTo("/login");
    }
});
