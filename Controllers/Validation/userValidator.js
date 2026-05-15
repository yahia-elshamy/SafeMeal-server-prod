// require joi
const joi = require("joi");

// create registerSchema 
const registerSchema = joi.object({
    name: joi.string().trim().min(2).max(50).required().messages({
        "string.min": "Name must be at least 2 characters",
        "string.max": "Name must be at most 50 characters",
        "any.required": "Name is required"
    }),
    email: joi.string().email({tlds: {allow: false}}).trim().lowercase().required().messages({
        "string.email": "Please enter a valid email address",
        "any.required": "Email is required"
    }),
    password: joi.string().min(8).max(60).required().messages({
        "string.min": "Password must be at least 8 characters",
        "any.required": "Password is required"
    })
});

// create loginSchema 
const loginSchema = joi.object({
    email: joi.string().email({tlds: {allow: false}}).trim().lowercase().required().messages({
        "string.email": "Please enter a valid email address",
        "any.required": "Email is required"
    }),
    password: joi.string().required().messages({
        "any.required": "Password is required"
    })
});

// export the registerSchema and loginSchema
module.exports = {registerSchema, loginSchema};