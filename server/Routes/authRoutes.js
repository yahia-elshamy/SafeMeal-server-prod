// require express and router
const express = require("express");
const router = express.Router();

// require controller
const { registerController, loginController, getMeController} = require("../Controllers/authControllers");

// require middleware
const validate = require("../Middlewares/validate.middleware");
const { registerSchema, loginSchema} = require("../Controllers/Validation/userValidator");
const authMiddleware = require("../Middlewares/authMiddleware");

router.post("/register", validate(registerSchema), registerController);
router.post("/login",    validate(loginSchema),    loginController);
router.get("/me", authMiddleware, getMeController);

module.exports = router;