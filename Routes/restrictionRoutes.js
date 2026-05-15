const express = require("express");
const router = express.Router();

const authMiddleware = require("../Middlewares/authMiddleware");
const roleMiddleware = require("../Middlewares/roleMiddleware");
const validate = require("../Middlewares/validate.middleware");


const {createRestriction, updateRestriction, deleteRestriction, getAllRestrictions, getRestrictionById} = require("../Controllers/restrictionControllers");
const {addRestrictionSchema, updateRestrictionSchema} = require("../Controllers/Validation/restrictionValidator");

router.get("/", getAllRestrictions);
router.get("/:id", getRestrictionById);
router.post("/", authMiddleware, roleMiddleware, validate(addRestrictionSchema), createRestriction);
router.put("/:id", authMiddleware, roleMiddleware, validate(updateRestrictionSchema), updateRestriction);
router.delete("/:id", authMiddleware, roleMiddleware, deleteRestriction);

module.exports = router;