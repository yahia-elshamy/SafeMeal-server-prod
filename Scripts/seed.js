require("dotenv").config();
const mongoose = require("mongoose");

// require all models
const User = require("../Models/User");
const Restriction = require("../Models/Restriction");
const Category = require("../Models/Category");
const Ingredient = require("../Models/Ingredient");
const Meal = require("../Models/Meal");

const bcrypt = require("bcrypt");

// writing the data arrays
const restrictions = [
    { name: "Diabetes", description: "Condition affecting blood sugar levels" },
    { name: "Gluten Intolerance", description: "Inability to digest gluten properly" },
    { name: "High Blood Pressure", description: "Condition requiring low sodium diet" },
    { name: "Lactose Intolerance", description: "Inability to digest lactose in dairy" },
    { name: "Nut Allergy", description: "Allergic reaction to nuts" },
    { name: "Heart Disease", description: "Condition requiring low fat diet" },
    { name: "Kidney Disease", description: "Condition requiring low protein diet" }
];

const categories = [
    { title: "Salads" },
    { title: "Soups" },
    { title: "Grilled" },
    { title: "Desserts" },
    { title: "Juices" }
];

const ingredients = [
    { name: "Olive Oil" },
    { name: "Chicken Breast" },
    { name: "Tomato" },
    { name: "Cucumber" },
    { name: "Lettuce" },
    { name: "Lemon" },
    { name: "Garlic" },
    { name: "Onion" },
    { name: "Salt" },
    { name: "Black Pepper" },
    { name: "Salmon" },
    { name: "Tuna" },
    { name: "Eggs" },
    { name: "Milk" },
    { name: "Flour" },
    { name: "Sugar" },
    { name: "Butter" },
    { name: "Rice" },
    { name: "Pasta" },
    { name: "Cheese" }
];

async function seed() {
    try {
        // connect to database
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to database");

        // 1. clear all old data
        await User.deleteMany();
        await Restriction.deleteMany();
        await Category.deleteMany();
        await Ingredient.deleteMany();
        await Meal.deleteMany();
        console.log("Old data cleared");

        // 2. seed restrictions
        const createdRestrictions = await Restriction.insertMany(restrictions);
        console.log("Restrictions seeded");

        // 3. seed categories
        const createdCategories = await Category.insertMany(categories);
        console.log("Categories seeded");

        // 4. seed ingredients
        const createdIngredients = await Ingredient.insertMany(ingredients);
        console.log("Ingredients seeded");

        // 5. seed meals
        const meals = [
            {
                title: "Greek Salad",
                description: "Fresh greek salad with vegetables and olive oil",
                image: "../uploads/Greek-Salad.jpg", 
                category: createdCategories[0]._id,
                ingredients: [createdIngredients[0]._id, createdIngredients[2]._id, createdIngredients[3]._id],
                restrictions: [createdRestrictions[0]._id]
            },
            {
                title: "Grilled Chicken",
                description: "Healthy grilled chicken breast with spices",
                image: "../uploads/Grilled-Chicken.jpg",
                category: createdCategories[2]._id,
                ingredients: [createdIngredients[1]._id, createdIngredients[6]._id],
                restrictions: []
            },
            {
                title: "Tomato Soup",
                description: "Classic tomato soup with fresh tomatoes",
                image: "../uploads/Tomato-Soup.jpg",
                category: createdCategories[1]._id,
                ingredients: [createdIngredients[2]._id, createdIngredients[7]._id],
                restrictions: [createdRestrictions[2]._id]
            },
            {
                title: "Grilled Salmon",
                description: "Fresh salmon fillet grilled with lemon and herbs",
                image: "../uploads/Grilled-Salmon.jpg",
                category: createdCategories[2]._id,
                ingredients: [createdIngredients[10]._id, createdIngredients[5]._id],
                restrictions: []
            },
            {
                title: "Caesar Salad",
                description: "Classic caesar salad with croutons and parmesan",
                image: "../uploads/Caesar-Salad.jpg",                
                category: createdCategories[0]._id,
                ingredients: [createdIngredients[4]._id, createdIngredients[19]._id],
                restrictions: [createdRestrictions[1]._id]
            }
        ];

        await Meal.insertMany(meals);
        console.log("Meals seeded");

        // 6. seed admin user
        const hashedPassword = await bcrypt.hash("admin123456", 10);
        await User.create({
            name: "Admin",
            email: "admin@safemeal.com",
            password: hashedPassword,
            role: "admin"
        });
        console.log("Admin user seeded");

        console.log("Database seeded successfully!");
        process.exit(0);

    } catch(error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
}

seed();