import mongoose from "mongoose";
const { Schema, model} = mongoose

const issueSchema = new Schema({
    title: {
        type: String, required: true
    },
    description: {
        type: String, required: true
    },
    severity: {
        type: String, enum:["low","medium","high","critical"], required: true,
    },
    issueLine: {
        type: Number,
        required: true
    },
    issueCategory: {
        type: String,
        required: true
    }
}, {_id: false})

const reviewSchema = new Schema({
    user: {type: Schema.Types.ObjectId,ref:"Users", required: true},
    reviewType: {
        type: String,
        enum: ["full","performance", "bugs","best-practices","security", "quality"],
        default: "full"
    },
    title: {type: String},
    language: {
        type: String,
        required: true,
        enum: ["typescript","javascript","python","c++","java","c#","html","css","go","rust","php","swift","kotlin"],
        default: "javascript"
    }, 
    code: {
        type: String,
        required: true
    },
    description: {type: String},
    strengths: [{type: String}],
    recommendations: [{type: String}],
    issues: [issueSchema],
    score: {type: Number, required: true},
    securityScore: {type: Number},
    performanceScore: {type: Number},
    bestPracticesScore: {type: Number},
    maintainability: {type: Number},
    correctness: {type: Number},
    qualityScore: {type: Number},    
}, {timestamps: true})

const reviewModel = model("Review", reviewSchema)
export default reviewModel