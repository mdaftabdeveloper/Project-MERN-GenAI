const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


/**
 * Registers a new user account.
 *
 * Validates the incoming request, checks if a user with the same username
 * or email already exists, hashes the password using bcrypt, creates the
 * user in the database, generates a JWT authentication token, stores the
 * token in an HTTP cookie, and returns the newly created user's details.
 *
 * @async
 * @function registerUserController
 * @param {import("express").Request} req - Express request object containing the user registration data.
 * @param {import("express").Response} res - Express response object used to send the API response.
 *
 * @requires req.body.username - Unique username of the user.
 * @requires req.body.email - Unique email address of the user.
 * @requires req.body.password - Plain-text password to be hashed before storage.
 *
 * @returns {Promise<void>}
 *
 * @response {201} User created successfully.
 * @response {400} Missing required fields or account already exists.
 *
 * @access Public
 */

async function registerUserController(req, res) {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({
            message: "Please provide username, email and password"
        });
    }

    const isUserAlreadyExists = await userModel.findOne({
        $or: [{ username }, { email }]
    });

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "Account already exists"
        });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        email,
        password: hash
    });

    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    res.cookie("token", token);

    res.status(201).json({
        message: "User created successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    });
}




/**
 * Handles user login authentication.
 * Verifies email/password, sets a JWT token in HTTP-only cookie, and returns user details.
 *
 * @async
 * 
 * @function loginUserController
 * 
 * @param {import('express').Request} req - Express request object containing login credentials in body.
 * @param {Object} req.body - The request body.
 * @param {string} req.body.email - User's email address.
 * @param {string} req.body.password - User's plain text password.
 * @param {import('express').Response} res - Express response object.
 * 
 * @returns {Promise<import('express').Response>} Express response with status code, message, and optional user payload.
 * 
 * @access Public
 */

async function loginUserController(req, res) {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) {
        return res.status(400).json({
            message: "Invliad email or password"
        });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        });
    }

    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    res.cookie("token", token);

    res.status(200).json({
        message: "User logged in successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    });
}

module.exports = {
    registerUserController,
    loginUserController
};