const User = require("../Models/User");
const Meal = require("../Models/Meal");

const filterMealsForUser = async (userId) => {
    // get the user
    const user = await User.findById(userId);
    // if the user doesn't exist
    if(!user)
        throw new Error("User not found", {cause: 404});
    
    // if there is no conditions return all meals
    const conditions = user.healthProfile.conditions;
    if(!conditions || conditions.length === 0){
        return await Meal.find()
        .populate("category")
        .populate("ingredients")
        .populate("restrictions");
    }

    // if the user has any conditions return the safe meals for him
    return await Meal.find({
        restrictions: {$nin: conditions}
    })
    .populate("category")
    .populate("ingredients")
    .populate("restrictions");
};

module.exports = filterMealsForUser;