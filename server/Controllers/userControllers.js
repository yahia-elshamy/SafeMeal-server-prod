const User = require("../Models/User");
const Restriction = require("../Models/Restriction");
const mongoose = require("mongoose");

const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find().select("-password");

        if(users.length === 0)
            return res.status(404).json({message: "No user founds!"});
        
        res.status(200).json({message: "Users found.", data: users});

    } catch(error){
        next(error);
    }
};

const deleteUser = async (req, res, next) => {
    try {
        const {id} = req.params;
        if(!mongoose.Types.ObjectId.isValid(id))
            return res.status(400).json({message:  "invalid user ID"});

        // check that the id is not belong to this current admin to not delete himself
        if (id === req.user.id)
            return res.status(400).json({message: "Cannot delete your own account"});
        
        const user = await User.findByIdAndDelete(id);

        if(!user)
            return res.status(404).json({message: "User not found!"});

        res.status(200).json({message: "User deleted"});

    } catch(error){
        next(error);
    }
};

const updateHealthProfile = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const {conditions} = req.body;
        
        // check if this conditions are in the database or not
        if(conditions && conditions.length > 0) {
            const restrictionCount = await Restriction.countDocuments({
                _id: {$in: conditions}
            });
            if(restrictionCount !== conditions.length)
                return res.status(404).json({message: "One or more conditions not found"});
        }

        // save in the database 
        const user = await User.findByIdAndUpdate(
            userId,
            {
                "healthProfile.conditions" : conditions || [],
                "healthProfile.completedAt" : Date.now()
            },
            {new: true}
        ).select("-password");

        res.status(200).json({message: "Health profile updated", data: user});
        
    } catch(error) {
        next(error);
    }  
};
module.exports = {getAllUsers, deleteUser, updateHealthProfile};