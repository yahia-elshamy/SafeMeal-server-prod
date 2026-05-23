const mongoose = require("mongoose");
const Restriction = require("../Models/Restriction");
const ApiErrorMiddleware = require("../Middlewares/ApiErrorMiddleware");

const createRestriction = async (req, res, next) => {
    try {
        const {name, description} = req.body;

        const restriction = await Restriction.create({
            name,
            description
        });

        res.status(201).json({message: "Restriction created", data: restriction});

    } catch(error) {
        if(error.code === 11000)
            return res.status(409).json({message: "Restriction name already exists"});
        next(error);
    }
};

const updateRestriction = async (req, res, next) => {
 try {
    const {id} = req.params;

    if(!mongoose.Types.ObjectId.isValid(id))
        return res.status(400).json({message: "Invalid restriction ID"});

    const restriction = await Restriction.findByIdAndUpdate(
        id,
        req.body,
        {new: true, runValidators: true}
    );

    if(!restriction)
        return res.status(404).json({message: "Restriction not found"});

    res.status(200).json({message: "Restriction updated", data: restriction});
 } catch(error) {
    if (error.code === 11000)
        return res.status(409).json({message: "Restriction name already exists"});
    next(error);
 }
};

const deleteRestriction = async (req, res, next) => {
    try {
        const {id} = req.params;

        if(!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({message: "Invalid restriction ID"});

        const restriction = await Restriction.findByIdAndDelete(id);

        if(!restriction)
            return res.status(404).json({message: "Restriction not found"});

        res.status(200).json({message: "Restriction deleted"});

    } catch(error) {
        next(error);
    }
};

const getAllRestrictions = async (req, res, next) => {
    try {
        const restrictions = await Restriction.find();

        if(restrictions.length === 0)
            return res.status(404).json({message: "No restriction found"});

        res.status(200).json({message: "Restrictions found", data: restrictions});
    } catch(error) {
        next(error);
    }
};

const getRestrictionById = async (req, res, next) => {
    try {
        const {id} = req.params;

        if(!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({message: "Invalid restriction ID"});

        const restriction = await Restriction.findById(id);

        if(!restriction)
            return res.status(404).json({message: "No restriction found"});

        res.status(200).json({message: "Restriction found", data: restriction});
    } catch(error) {
        next(error);
    }
};

module.exports = {createRestriction, updateRestriction, deleteRestriction, getAllRestrictions, getRestrictionById};