import * as z from 'zod';

export const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
    username: z.string().min(3, "Username must be at least 3 characters").max(15, "Username must be at most 15 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters").max(20, "Password must be at most 20 characters"),
}); 


export const reviewSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters").max(20, "Title must be at most 20 characters"),
    language: z.string().min(3, "Language must be at least 3 characters").max(20, "Language must be at most 20 characters"),
    code: z.string().min(3, "Code must be at least 3 characters").max(5000, "Code must be at most 5000 characters"),
    description: z.string().min(3, "Description must be at least 3 characters").max(500, "Description must be at most 500 characters")
})