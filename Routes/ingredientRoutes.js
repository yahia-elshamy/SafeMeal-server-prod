const express = require("express");
const router = express.Router();

const authMiddleware = require("../Middlewares/authMiddleware");
const roleMiddleware = require("../Middlewares/roleMiddleware");
const validate = require("../Middlewares/validate.middleware");

const {createIngredient, updateIngredient, deleteIngredient, getAllIngredients, getIngredientById} = require("../Controllers/ingredientControllers");
const {addIngredientSchema, updateIngredientSchema} = require("../Controllers/Validation/ingredientValidator");

router.post("/", authMiddleware, roleMiddleware, validate(addIngredientSchema), createIngredient);
router.put("/:id", authMiddleware, roleMiddleware, validate(updateIngredientSchema), updateIngredient);
router.delete("/:id", authMiddleware, roleMiddleware, deleteIngredient);
router.get("/", getAllIngredients);
router.get("/:id", getIngredientById);

module.exports = router;