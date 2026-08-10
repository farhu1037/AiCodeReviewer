
export const useAuthStore = defineStore("auth", () => {
    const user = ref(null);
    const isLoading = ref(false);

    return { user, isLoading}
})