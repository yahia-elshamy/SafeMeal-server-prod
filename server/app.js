// require the dotenv file
require("dotenv").config();

// require mongoose
const mongoose = require("mongoose");

// require express and store it into variable to use it
const express = require("express");
const app = express();
const path = require("path"); // ⬅️ [إضافة جديدة] لاستدعاء مكتبة التعامل مع مسارات الملفات

const cors = require("cors");
app.use(cors({
    origin: "*", // ⬅️ [تعديل] اجعلها نجمة لتسمح باستقبال الطلبات من أي مكان عند الرفع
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

// use routes in Endpoints (مسارات الـ API الخلفية)
app.use("/api/auth", authRoutes);
app.use("/api/restrictions", RestrictionRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/ingredients", ingredientRoutes);
app.use("/api/meals", mealRoutes);
app.use("/api/users", userRoutes);

// error handler
const errorMiddleware = require("./Middlewares/ApiErrorMiddleware");
app.use(errorMiddleware);


// =============================================================
// 🔥 [إضافة جديدة كلياً] كود ربط وتشغيل الـ Frontend (React)
// =============================================================

// 1. إخبار السيرفر بأن يقرأ الملفات الثابتة من مجلد dist الجديد
app.use(express.static(path.join(__dirname, "dist")));

// 2. أي مسار يكتبه المستخدم في المتصفح غير مسارات الـ API أعلاه، يتم توجيهه لملف index.html الخاص بالرياكت
app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "dist", "index.html"));
});

// =============================================================


// Run Server
app.listen(port, "0.0.0.0", ()=>{ // ⬅️ [تعديل] إضافة "0.0.0.0" مهمة جداً لتعمل الاستضافة السحابية
    console.log(`The Server is running on port: ${port}`);
});