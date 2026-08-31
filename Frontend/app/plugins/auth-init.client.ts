import { useAuthStore } from '~/stores/auth.store';

export default defineNuxtPlugin(async () => {
    const authStore = useAuthStore();

    if (!authStore.user) {
        await authStore.initialize()
    }
});