const express = require("express");
const router = express.Router();

const authMiddleware = require("../Middlewares/authMiddleware");
const roleMiddleware = require("../Middlewares/roleMiddleware");
const validate = require("../Middlewares/validate.middleware");

const {createCategory, updateCategory, deleteCategory, getAllCategories, getCategoryById} = require("../Controllers/categoryControllers");
const {addCategorySchema, updateCategorySchema} = require("../Controllers/Validation/categoryValidator");


router.post("/", authMiddleware, roleMiddleware, validate(addCategorySchema), createCategory);
router.put("/:id", authMiddleware, roleMiddleware, validate(updateCategorySchema), updateCategory);
router.delete("/:id", authMiddleware, roleMiddleware, deleteCategory);
router.get("/", getAllCategories);
router.get("/:id", getCategoryById);

module.exports = router;