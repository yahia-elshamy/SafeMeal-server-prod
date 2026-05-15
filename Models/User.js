// require mongoose
const mongoose = require("mongoose");

// create User schema
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 8
    },
    role: {
        type: String,
        enum: ["admin", "user"],
        default: "user"
    },
    healthProfile: {
        conditions: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Restriction"
            }
        ],
        completedAt: {
            type: Date,
            default: null
        }
    },

}, {timestamps: true});

// create model 
const User = mongoose.model("User", userSchema);

// export the schema
module.exports = User;