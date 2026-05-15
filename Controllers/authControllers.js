// require the User model
const User = require("../Models/User");

// require bcrypt and JWT
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// create Register controller
const registerController = async (req, res, next) => {
    try {
        // get all required data from the user
        const {name, email, password} = req.body;

        // check if email is already exists
        const existingUser = await User.findOne({email});
        if (existingUser)
            return res.status(409).json({message: "Email is already in use"});

        // hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // create the user 
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        // generate JWT
        const token = jwt.sign(
            {id: user._id, role: user.role},
            process.env.JWT_SECRET,
            {expiresIn: "7d"});

        res.status(201).json({
            message: "Account created successfully",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch(error) {
        next(error);
    }
};


// create Login controller
const loginController = async (req, res, next) => {
    try {
        // get data from user
        const {email, password} = req.body;

        // check if user exist
        const user = await User.findOne({email});
        if(!user)
            return res.status(401).json({message: "Invalid email or password"});

        // compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch)
            return res.status(401).json({message: "Invalid email or password"});

        // generate JWT 
        const token = jwt.sign(
            {id: user._id, role: user.role},
            process.env.JWT_SECRET,
            {expiresIn: "7d"});

        res.status(200).json({
            message: "Logged in successfully",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch(error) {
        next(error);
    }
};


// create Me controller
const getMeController = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if (!user)
            return res.status(404).json({message: "User not found"});

        res.status(200).json({user});
    } catch(error){
        next(error);
    }
}

// export the controllers
module.exports = {registerController, loginController, getMeController};