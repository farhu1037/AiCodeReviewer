import { GoogleGenAI } from "@google/genai";
import * as z from "zod"


// Schema for structured AI code review response matching review.model.js
const reviewJsonSchema = {
    type: "object",
    properties: {
        score: {
            type: "number",
            description: "Code quality score rating from 0 to 100."
        },
        issues: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    title: {
                        type: "string",
                        description: "Title of the issue, Title should be short and descriptive"
                    },
                    description: {
                        type: "string",
                        description: "Description of the issue"
                    },
                    severity: {
                        type: "string",
                        enum: ["low", "medium", "high", "critical"],
                        description: "Severity of the issue"
                    },
                    issueLine: {
                        type: "number",
                        description: "Line number of the issue in code"
                    },
                    issueCategory: {
                        type: "string",
                        description: "Category of the issue, such as: 'bug', 'security', 'performance', 'best-practices', 'quality'"
                    }
                },
                required: ["title","description", "severity", "issueLine", "issueCategory"]
            },
            description: "List of identified issues, bugs, security flaws, or code smells."
        },
        strengths: {
            type: "array",
            items: {
                type: "string"
            },
            description: "List of identified strengths of the code. Each strength item should be a string, short which gives full meaning." 
        },
        recommendations: {
            type: "array",
            items: {
                type: "string",
            },
            description: "List of recommended best practices, security measures, or architectural standards. Each strength item should be a string, short which gives full meaning. " 
        }   ,
        securityScore: {
            type: "number",
            description: "Security score rating from 0 to 100."
        },
        performanceScore: {
            type: "number",
            description: "Performance score rating from 0 to 100."
        },
        bestPracticesScore: {
            type: "number",
            description: "Best practices score rating from 0 to 100."
        },
        qualityScore: {
            type: "number",
            description: "Quality score rating from 0 to 100."
        },
        correctness: {
            type: "number",
            description: "Correctness score rating from 0 to 100."
        },
        maintainability: {
            type: "number",
            description: "Maintainability score rating from 0 to 100."
        }
    },
    required: ["score", "issues", "strengths", "recommendations", "securityScore", "performanceScore", "bestPracticesScore", "qualityScore", "correctness", "maintainability"]
};

const reviewSchema = z.fromJSONSchema(reviewJsonSchema)
                
const client = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GEN_AI
});

async function ReviewCode({ code, language, reviewType, description = "" }) {
    const prompt = `You are an expert senior software engineer and code reviewer.
Review the following code written in ${language}.

Review Focus: ${reviewType}
Additional User Context: ${description || "None provided"}

Code to review:
\`\`\`${language}
${code}
\`\`\`

Provide a comprehensive review adhering strictly to the required JSON schema:
- description: Executive summary of the code quality and overall feedback.
- score: Code rating out of 100 (0 = critical bugs/broken code, 100 = flawless code).
- issues: Specific problems, security risks, or performance bottlenecks.
- strengths: Good practices in code.
- recommendations: Industry standard best practices relevant to this code.`;

    const response = await client.interactions.create({
        model: process.env.GEMINI_MODEL || "gemini-3.6-flash",
        input: prompt,
        response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: reviewJsonSchema
        },
    });

    const review = reviewSchema.parse(JSON.parse(response.output_text)); 
    console.log("from AI service: ",review) 
    return review;
}

export { ReviewCode }
