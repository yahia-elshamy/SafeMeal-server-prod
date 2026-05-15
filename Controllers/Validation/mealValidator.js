const joi = require("joi");

const addMealSchema = joi.object({
    title: joi.string().trim().min(5).max(50).required().messages({
        "string.min" : "Meal title must be at least 5 characters",
        "string.max" : "Meal title must be at most 50 characters",
        "any.required" : "Title is required"
    }),
    description: joi.string().trim().min(10).max(255).required().messages({
        "string.min" : "Meal description must be at least 10 characters",
        "string.max" : "Meal description must be at most 255 characters",
        "any.required" : "Description is required"
    }),
    image: joi.string().uri().optional().messages({
        "string.uri" : "Image must be a valid URL"
    }),
    category: joi.string().hex().length(24).required().messages({
        "any.required" : "category is required"
    }),
    ingredients: joi.array().items(joi.string().hex().length(24).optional()),
    restrictions: joi.array().items(joi.string().hex().length(24).optional())
});

const updateMealSchema = joi.object({
    title: joi.string().trim().min(5).max(50).messages({
        "string.min" : "Meal title must be at least 5 characters",
        "string.max" : "Meal title must be at most 50 characters"
    }),
    description: joi.string().trim().min(10).max(255).messages({
        "string.min" : "Meal description must be at least 10 characters",
        "string.max" : "Meal description must be at most 255 characters"
    }),
    image: joi.string().uri().optional().messages({
        "string.uri" : "Image must be a valid URL"
    }),
    category: joi.string().hex().length(24),
    ingredients: joi.array().items(joi.string().hex().length(24)),
    restrictions: joi.array().items(joi.string().hex().length(24))
});

module.exports = {addMealSchema, updateMealSchema};