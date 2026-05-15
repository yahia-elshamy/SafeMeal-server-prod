const express = require("express");
const router = express.Router();
const upload = require("../Middlewares/upload.middleware");

const authMiddleware = require("../Middlewares/authMiddleware");
const roleMiddleware = require("../Middlewares/roleMiddleware");
const validate = require("../Middlewares/validate.middleware");

const {addMealSchema, updateMealSchema} = require("../Controllers/Validation/mealValidator");
const {createMeal, updateMeal, deleteMeal, getAllMeals, getMealById, getRecommendedMeals} = require("../Controllers/mealControllers");

router.post("/", authMiddleware, roleMiddleware, upload.single("image"), validate(addMealSchema), createMeal);
router.put("/:id", authMiddleware, roleMiddleware, upload.single("image"), validate(updateMealSchema), updateMeal);
router.delete("/:id", authMiddleware, roleMiddleware, deleteMeal);
router.get("/recommended", authMiddleware, getRecommendedMeals);
router.get("/", getAllMeals);
router.get("/:id", getMealById);

module.exports = router;