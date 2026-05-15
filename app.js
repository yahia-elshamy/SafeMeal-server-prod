// require the dotenv file
require("dotenv").config();

// require mongoose
const mongoose = require("mongoose");

// require express and store it into variable to use it
const express = require("express");
const app = express();

const cors = require("cors");
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://your-app.vercel.app"  // ← هتضيفه بعدين
    ],
    credentials: true
}));


// use the middleware
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// initialize the variables inside the dotenv file
const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGO_URI;

async function dbConnection() {
    try {
        await mongoose.connect(mongoUri);
        console.log("Connected Successfully");
    } catch(error) {
        console.log("Database connection failed:" ,error);
        process.exit(1);
    }
}

dbConnection();

// require routes
const authRoutes = require("./Routes/authRoutes");
const RestrictionRoutes = require("./Routes/restrictionRoutes");
const categoryRoutes = require("./Routes/categoryRoutes");
const ingredientRoutes = require("./Routes/ingredientRoutes");
const mealRoutes = require("./Routes/mealRoutes");
const userRoutes = require("./Routes/userRoutes");

// use routes in Endpoints
app.use("/api/auth", authRoutes);
app.use("/api/restrictions", RestrictionRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/ingredients", ingredientRoutes);
app.use("/api/meals", mealRoutes);
app.use("/api/users", userRoutes);

// error handler
const errorMiddleware = require("./Middlewares/ApiErrorMiddleware");

app.use(errorMiddleware);

// Run Server
app.listen(port, ()=>{
    console.log(`The Server is running on port: ${port}`);
});