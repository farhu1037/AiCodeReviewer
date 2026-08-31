// useReview.ts
import { review, getReviews, deleteReview, getReviewById as fetchReviewById } from "~/services/review.services.ts"
import { storeToRefs } from "pinia";
import { useReviewStore } from "~/stores/review.store.ts";

 
export const useReview = () => {
    const reviewStore = useReviewStore();
    const { isLoading, result } = storeToRefs(reviewStore);


    const handleReview = async ({code, language, reviewType, description, title}: {code: string, language: string, reviewType: string, description: string, title: string}) => {
        isLoading.value = true
        try {
            const response = await review(code, language, reviewType, description, title);
            // result.value = response?.codeReview || response?.review || response;
            reviewStore.setReview(response)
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

    const getAllReviews = async () => {
        isLoading.value = true
        try {
            const response = await getReviews()
            reviewStore.setReviews(response);
        } catch (error: any) {           
            throw createError({
                statusCode: error?.response?.status || 500,
                message: error?.response?.data?.message || "Failed to fetch reviews",
                fatal: false
            });
        } finally {
            isLoading.value = false;
        }
    }

    const getReviewById = async (id: string) => {
        isLoading.value = true
        try {
            const response = await fetchReviewById(id)
            console.log("from composable: ", response);
            reviewStore.setReview(response);
        } catch (error: any) {
            throw createError({
                statusCode: error?.response?.status || 500,
                message: error?.response?.data?.message || "Failed to fetch review",
                fatal: false
            });
        } finally {
            isLoading.value = false;
        }
    }

    const handleRemoveReview = async (id: string) => {
        isLoading.value = true
        try {
            await deleteReview(id);
            await getAllReviews();
        } catch (error: any) {
            throw createError({
                statusCode: error?.response?.status || 500,
                message: error?.response?.data?.message || "Failed to remove review",
                fatal: false
            });
        } finally {
            isLoading.value = false;
        }
    }

    return { handleReview, getAllReviews, handleRemoveReview, getReviewById } 
}