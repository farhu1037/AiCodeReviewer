

export const useReviewStore = defineStore("review", () => {
    const result = ref(null);
    const isLoading = ref(false);
    const reviews = ref([]);
    // const review = ref(null);

    const setReviews = (response: any) => {
        reviews.value = response;
    }

    const setReview = (response: any) => {
        result.value = response?.review || response?.codeReview || response;
        console.log(result.value);
    }

    return { result, isLoading, reviews, setReviews, setReview }
}) 