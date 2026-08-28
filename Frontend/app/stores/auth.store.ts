import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", () => {
    const user = ref(null);
    const isLoading = ref(false);
    const token = ref(null);

    return { user, isLoading, token}
})