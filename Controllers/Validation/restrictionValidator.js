const joi = require("joi");

const addRestrictionSchema = joi.object({
    name: joi.string().trim().min(2).max(50).required().messages({
        "string.min" : "Name must be at least 2 characters",
        "string.max" : "Name must be at most 50 characters",
        "any.required" : "Name is required"
    }),
    description: joi.string().trim().min(10).max(355).required().messages({
        "string.min" : "Description must be at least 10 characters",
        "string.max" : "Description must be at most 355 characters",
        "any.required" : "Description is required"
    })
});

const updateRestrictionSchema = joi.object({
    name: joi.string().trim().min(2).max(50).messages({
        "string.min" : "Name must be at least 2 characters",
        "string.max" : "Name must be at most 50 characters"
    }),
    description: joi.string().trim().min(10).max(355).messages({
        "string.min" : "Description must be at least 10 characters",
        "string.max" : "Description must be at most 355 characters"
    })
});

module.exports = {addRestrictionSchema, updateRestrictionSchema};