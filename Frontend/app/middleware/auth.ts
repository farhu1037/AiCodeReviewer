import { useAuthStore } from '~/stores/auth.store';

export default defineNuxtRouteMiddleware(async (to, from) => {
    const authStore = useAuthStore();
    
    if (!authStore.initialized) {
        await authStore.initialize();
    }
    
    if (!authStore.user) {
        return navigateTo('/login');
    }
});