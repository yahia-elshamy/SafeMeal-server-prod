const joi = require("joi");

const addIngredientSchema = joi.object({
    name: joi.string().trim().min(2).max(25).required().messages({
        "string.min" : "Ingredient name must be at least 2 characters",
        "string.max" : "Ingredient name must be at most 25 characters",
        "any.required" : "Ingredient name is required"
    })
});

const updateIngredientSchema = joi.object({
    name: joi.string().trim().min(2).max(25).messages({
        "string.min" : "Ingredient name must be at least 2 characters",
        "string.max" : "Ingredient name must be at most 25 characters"
    })
});

module.exports = {addIngredientSchema, updateIngredientSchema};