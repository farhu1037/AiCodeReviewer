// useReview.ts
import { review } from "~/services/review.services.ts"
import { storeToRefs } from "pinia";
 
export const useReview = () => {
    const reviewStore = useReviewStore();
    const { isLoading, result } = storeToRefs(reviewStore);
    const handleReview = async ({code, language, reviewType, description, title}: {code: string, language: string, reviewType: string, description: string, title: string}) => {
        isLoading.value = true
        try {
            const response = await review(code, language, reviewType, description, title);
            result.value = response;
            console.log(result.value);
        } catch (error: any) {
            throw createError({
                statusCode: error?.response?.status || 500,
                message: error?.response?.data?.message || "Review failed",
                fatal: false
            });
        }finally {
            isLoading.value = false;
        }       
    }

    return { handleReview }
}