import { ReviewCode } from "../services/ai.services.js";
import reviewModel from "../models/review.model.js";



const review = async (req, res) => {
    const { code, language, reviewType, description, title } = req.body;

    if (!code || !language || !reviewType) {
        return res.status(400).json({ success: false, message: "Code, language, and review type are required" });
    }

    const review = await ReviewCode({ code, language, reviewType, description });
    
    const codeReview = await reviewModel.create({
        user: req.user.id,
        reviewType,
        language,
        code,
        title,
        description,
        ...review
    });
    
    return res.status(200).json({
        success: true,
        message: "Code review completed successfully",
        codeReview
    });
}   

const getReviews = async (req, res) => {
    const reviews = await reviewModel.find({user: req.user.id}).select("language title createdAt score issues").sort({createdAt: -1});
    return res.status(200).json({
        success: true,
        message: "Reviews fetched successfully",
        reviews
    });
}

const getReviewById = async (req, res) => {
    const review = await reviewModel.findById(req.params.id);
    return res.status(200).json({
        success: true,
        message: "Review fetched successfully",
        review
    });
}

const deleteReview = async (req, res) => {
    await reviewModel.findByIdAndDelete(req.params.id);
    return res.status(200).json({
        success: true,
        message: "Review deleted successfully"
    });
}

export { review, getReviews, getReviewById, deleteReview }