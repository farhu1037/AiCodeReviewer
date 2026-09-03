

export const useReviewStore = defineStore("review", () => {
    const result = ref(null);
    const isLoading = ref(false);
    const reviews = ref([]);
    // const review = ref(null);

    const setReviews = (response: any) => {
        reviews.value = response.reviews;
    }

    const setReview = (response: any) => {
        result.value = response?.review || response?.codeReview || response;
    }

    const resetReview = () => {
        result.value = null;
    }

    return { result, isLoading, reviews, setReviews, setReview, resetReview }
}) 