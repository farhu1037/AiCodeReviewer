import express from "express";
import { review, getReviews, getReviewById, deleteReview } from "../controllers/review.controllers.js";
import authenticate from "../middlewares/auth.middleware.js";
import {reviewValidation} from "../middlewares/validation.middleware.js";
const router = express.Router();

router.post("/", authenticate, reviewValidation, review);
router.get("/", authenticate, getReviews);
router.get("/:id", authenticate, getReviewById)
router.delete("/:id", authenticate, deleteReview)  

export default router;