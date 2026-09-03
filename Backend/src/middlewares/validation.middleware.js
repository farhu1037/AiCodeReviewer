import {body, validationResult} from "express-validator";

async function validateResult(req, res, next) {
    const errors = validationResult(req);

    if(!errors.isEmpty()) {
        return res.status(400).json({errors: errors.array()})
    }
    next();
}


const registrationValidation = [
    body("username")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isString()
    .withMessage("Name must be a string")
    .isLength({min: 3, max: 20})
    .withMessage("Name must be at least 3 characters and at most 20 characters"),
    body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email"),
    body("password")
    .isLength({min: 6})
    .withMessage("Password must be at least 6 characters"),
    validateResult
]

const loginValidation = [
    body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email"),
    body("password")
    .trim()
    .notEmpty()
    .withMessage("Password is required")
    .isLength({min: 6})
    .withMessage("Password must be at least 6 characters"),
    validateResult
]

const reviewValidation = [
    body("code")
    .trim()
    .notEmpty()
    .withMessage("Code is required")
    .isString()
    .withMessage("Code must be a string"),
    body("language")
    .trim()
    .notEmpty()
    .withMessage("Language is required")
    .isString()
    .withMessage("Language must be a string"),
    body("reviewType")
    .trim()
    .notEmpty()
    .withMessage("Review type is required")
    .isString()
    .withMessage("Review type must be a string"),  
    body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required")
    .isString()
    .withMessage("Description must be a string"),
    body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isString()
    .withMessage("Title must be a string")
    .isLength({min: 1, max: 100})
    .withMessage("Title must be at least 1 character and at most 100 characters"),
    validateResult
]


export {
    registrationValidation,
    loginValidation,
    reviewValidation
}
 
