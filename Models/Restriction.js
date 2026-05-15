const mongoose = require("mongoose");

const restrictionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 50,
        trim: true,
        unique: true
    },
    description: {
        type: String,
        required: true,
        minlength: 10,
        maxlength: 355,
        trim: true
    }
}, {timestamps: true});

const Restriction = mongoose.model("Restriction", restrictionSchema);

module.exports = Restriction;