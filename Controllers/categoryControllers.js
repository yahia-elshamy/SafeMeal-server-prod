const Category = require("../Models/Category");
const mongoose = require("mongoose");

const createCategory = async (req, res, next) => {
    try {
        const {title} = req.body;

        const category = await Category.create({title});

        res.status(201).json({message: "Category created successfully", data: category});
    } catch(error) {
        if(error.code === 11000)
            return res.status(409).json({message: "Category name already exists"});
        next(error);
    }
};

const updateCategory = async (req, res, next) => {
    try {
        const {id} = req.params;

        if(!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({message: "Invalid category ID"})

        const category = await Category.findByIdAndUpdate(
            id,
            req.body,
            {new: true, runValidators: true}
        );

        if(!category)
            return res.status(404).json({message: "Category not found"});

        res.status(200).json({message: "Category updated", data: category});
        

    } catch(error) {
        if(error.code === 11000)
            return res.status(409).json({message: "Category name already exists"});
        next(error);
    }
};

const deleteCategory = async (req, res, next) => {
    try {
        const {id} = req.params;

        if(!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({message: "Invalid category ID"});

        const category = await Category.findByIdAndDelete(id);

        if(!category)
            return res.status(404).json({message: "Category not found"});

        res.status(200).json({message: "Category Deleted"});

    } catch(error){
        next(error);
    }
};

const getAllCategories = async (req, res, next) => {
    try {
        const category = await Category.find();

        if(category.length === 0)
            return res.status(404).json({message: "No category found"});

        res.status(200).json({message: "Categories found", data: category});
    } catch(error) {
        next(error);
    }
};

const getCategoryById = async (req, res, next) => {
    try {
        const {id} = req.params;
        
        if(!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({message: "Invalid category ID"});

        const category = await Category.findById(id);

        if(!category)
            return res.status(404).json({message: "Category not found"});

        res.status(200).json({message: "Category found", data: category});
    } catch(error) {
        next(error);
    }
}

module.exports = {createCategory, updateCategory, deleteCategory, getAllCategories, getCategoryById};