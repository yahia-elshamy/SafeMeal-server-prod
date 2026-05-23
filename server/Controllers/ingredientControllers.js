const Ingredient = require("../Models/Ingredient");
const mongoose = require("mongoose");

const createIngredient = async (req, res, next) => {
    try{
        const {name} = req.body;

        const ingredient = await Ingredient.create({
            name
        });

        res.status(201).json({message: "Ingredient created", data: ingredient});
    } catch(error) {
        if(error.code === 11000)
            return res.status(409).json({message: "Ingredient name is already exists"});
        next(error);
    }
};

const updateIngredient = async (req, res, next) => {
    try {
        const {id} = req.params;

        if(!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({message: "Invalid ingredient ID"});

        const ingredient = await Ingredient.findByIdAndUpdate(
            id,
            req.body,
            {new: true, runValidators: true}
        );

        if(!ingredient)
            return res.status(404).json({message: "Ingredient not found"});

        res.status(200).json({message: "Ingredient updated", data: ingredient});
    } catch(error) {
        if (error.code === 11000)
            return res.status(409).json({message: "Ingredient name is already exists"});
        next(error);
    }
};

const deleteIngredient = async (req, res, next) => {
    try {
        const {id} = req.params;

        if(!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({message: "Invalid ingredient ID"});

        const ingredient = await Ingredient.findByIdAndDelete(id);

        if(!ingredient)
            return res.status(404).json({message: "Ingredient not found"});

        res.status(200).json({message: "Ingredient deleted"});
    } catch(error) {
        next(error);
    }
};

const getAllIngredients = async (req, res, next) => {
    try {
        const ingredients = await Ingredient.find();

        if(ingredients.length === 0)
            return res.status(404).json({message: "No ingredients found"});

        res.status(200).json({message: "Ingredients found", data: ingredients});
    } catch(error) {
        next(error);
    }
};

const getIngredientById = async (req, res, next) => {
    try {
        const {id} = req.params;

        if(!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({message: "Invalid ingredient ID"});

        const ingredient = await Ingredient.findById(id);

        if(!ingredient)
            return res.status(404).json({message: "Ingredient not found"});

        res.status(200).json({message: "Ingredient found", data: ingredient});
    } catch(error) {
        next(error);
    }
}

module.exports = {createIngredient, updateIngredient, deleteIngredient, getAllIngredients, getIngredientById};