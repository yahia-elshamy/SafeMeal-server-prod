const express = require("express");
const router = express.Router();

const {getAllUsers, deleteUser, updateHealthProfile} = require("../Controllers/userControllers");
const authMiddleware = require("../Middlewares/authMiddleware");
const roleMiddleware = require("../Middlewares/roleMiddleware");

router.get("/", authMiddleware, roleMiddleware, getAllUsers);
router.delete("/:id", authMiddleware, roleMiddleware, deleteUser);
router.put("/health-profile", authMiddleware, updateHealthProfile);

module.exports = router;