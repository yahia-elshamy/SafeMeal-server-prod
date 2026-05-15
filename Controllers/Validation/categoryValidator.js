const joi = require("joi");

const addCategorySchema = joi.object({
    title: joi.string().trim().min(5).max(20).required().messages({
        "string.min" : "Title must be at least 5 characters",
        "string.max" : "Title must be at most 20 characters",
        "any.required" : "Title is required"
})
});

const updateCategorySchema = joi.object({
    title: joi.string().trim().min(5).max(20).messages({
        "string.min" : "Title must be at least 5 characters",
        "string.max" : "Title must be at most 20 characters"
    })
});

module.exports = {addCategorySchema, updateCategorySchema};