const Meal = require("../Models/Meal");
const Category = require("../Models/Category");
const Ingredient = require("../Models/Ingredient");
const Restriction = require("../Models/Restriction");
const filterMealsForUser = require("../Services/recommendation.service");

const mongoose = require("mongoose");

const createMeal = async (req, res, next) => {
    try {
        const categoryExist = await Category.findById(req.body.category);
        if(!categoryExist)
            return res.status(404).json({message: "Category not found"});

        if(req.body.ingredients && req.body.ingredients.length > 0) {
            const ingredientCount = await Ingredient.countDocuments({
                _id: {$in: req.body.ingredients}
            });
            if(ingredientCount !== req.body.ingredients.length)
                return res.status(404).json({message: "One or more ingredients not found"});
        }

        if(req.body.restrictions && req.body.restrictions.length > 0) {
        const restrictionCount = await Restriction.countDocuments({
            _id: { $in: req.body.restrictions }
        });
        if(restrictionCount !== req.body.restrictions.length)
            return res.status(404).json({message: "One or more restrictions not found"});
        }

        if(req.file) {
            req.body.image = `/uploads/${req.file.filename}`;
        }

        const meal = await Meal.create(req.body);
        res.status(201).json({message: "Meal created", data: meal});
    } catch(error) {
        if(error.code === 11000)
            return res.status(409).json({message: "Meal is already exists"});
        next(error);
    }
};

const updateMeal = async (req, res, next) => {
    try {
        const {id} = req.params;

        if(!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({message: "Meal ID is not valid"});

        if(req.body.category) {
            const categoryExists = await Category.findById(req.body.category);
            if(!categoryExists)
                return res.status(404).json({message: "Category not found"});
        }

        if(req.body.ingredients && req.body.ingredients.length > 0) {
            const ingredientCount = await Ingredient.countDocuments({
                _id: {$in: req.body.ingredients}
            });
            if(ingredientCount !== req.body.ingredients.length)
                return res.status(404).json({message: "One or more ingredients not found"});
        }

        if(req.body.restrictions && req.body.restrictions.length > 0) {
            const restrictionCount = await Restriction.countDocuments({
                _id: {$in: req.body.restrictions}
            });
            if(restrictionCount !== req.body.restrictions.length)
                return res.status(404).json({message: "One or more restrictions not found"});
        }

        if(req.file) {
            req.body.image = `/uploads/${req.file.filename}`;
        }

        const meal = await Meal.findByIdAndUpdate(
            id,
            req.body,
            {new: true, runValidators: true}
        );

        if(!meal)
            return res.status(404).json({message: "Meal not found"});

        res.status(200).json({message: "Meal updated", data: meal});
    } catch(error) {
        if(error.code === 11000)
            return res.status(409).json({message: "Meal already exists"});
        next(error);
    }
};

const deleteMeal = async (req, res, next) => {
    try {
        const {id} = req.params;

        if(!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({message: "Meal ID is not valid"});

        const meal = await Meal.findByIdAndDelete(id);

        if(!meal)
            return res.status(404).json({message: "Meal not found"});

        res.status(200).json({message: "Meal deleted"});

    } catch(error) {
        next(error);
    }
};

const getAllMeals = async (req, res, next) => {
    try {
        const meals = await Meal.find().populate("category").populate("ingredients").populate("restrictions");

        if(meals.length === 0)
            return res.status(404).json({message: "No meals found"});

        res.status(200).json({message: "All meals found", data: meals});
    } catch(error) {
        next(error);
    }
};

const getMealById = async (req, res, next) => {
    try {
        const {id} = req.params;

        if(!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({message: "Meal ID is not valid"});

        const meal = await Meal.findById(id).populate("category").populate("ingredients").populate("restrictions");

        if(!meal)
            return res.status(404).json({message: "Meal not found"});

        res.status(200).json({message: "Meal found", data: meal});
    } catch(error) {
        next(error);
    }
};

const getRecommendedMeals = async (req, res, next) => {
    try {
        // get the user ID from the decoded token
        const userId = req.user.id;

        // call the service
        const meals = await filterMealsForUser(userId);

        res.status(200).json({message: "Recommended meals found", data: meals});

    } catch(error) {
        next(error);
    }
};

module.exports = {createMeal, updateMeal, deleteMeal, getAllMeals, getMealById, getRecommendedMeals};