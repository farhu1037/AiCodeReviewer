import api from "./api.service.ts";
import { useAuthStore } from "~/stores/auth.store.ts";

export const review = async (code: string, language: string, reviewType: string, description: string, title: string) => {  
    const response = await api.post("/api/review/", { code, language, reviewType, description, title });
    return response.data;
};

export const getReviews = async () => {
    const response = await api.get("/api/review/");
    return response.data;
};

//getReviewById
export const getReviewById = async (id: string) => {
    const response = await api.get(`/api/review/${id}`);
    return response.data;
};

//deleteReview
export const deleteReview = async (id: string) => {
    const response = await api.delete(`/api/review/${id}`);
    return response.data;
};

 