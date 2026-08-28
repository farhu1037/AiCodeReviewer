

export const useReviewStore = defineStore("review", () => {
    const result = ref(null);
    const isLoading = ref(false);

    return { result, isLoading }
})