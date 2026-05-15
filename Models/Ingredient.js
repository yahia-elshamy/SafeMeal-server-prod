const mongoose = require("mongoose");

const ingredientSchema = new mongoose.Schema({
    name: {
        type: String,
        unique: true,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 25
    }
}, {timestamps: true});

const Ingredient = mongoose.model("Ingredient", ingredientSchema);

module.exports = Ingredient;