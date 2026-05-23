const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema({
    title: {
        type: String,
        unique: true,
        trim: true,
        required: true,
        minlength: 5,
        maxlength: 50
    },
    description: {
        type: String,
        trim: true,
        required: true,
        minlength: 10,
        maxlength: 255
    },
    image: {
        type: String,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category"
    },
    ingredients: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Ingredient"
    }],
    restrictions: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Restriction"
    }]
}, {timestamps: true});

const Meal = mongoose.model("Meal", mealSchema);

module.exports = Meal;