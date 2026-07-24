const mongoose = require("mongoose");

/**
 * User schema definition.
 *
 * Defines the structure of user documents stored in MongoDB.
 * Each user must have a unique username, a unique email address,
 * and a hashed password.
 *
 * @typedef {Object} User
 * @property {string} username - Unique username of the user.
 * @property {string} email - Unique email address of the user.
 * @property {string} password - Hashed password of the user.
 */

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: [true, "Username already taken"],
        required: true
    },

    email: {
        type: String,
        unique: [true, "Account already exists witht this email address"],
        required: true
    },

    password: {
        type: String,
        required: true
    }
});

/**
 * Mongoose model for the User collection.
 *
 * Provides methods to create, read, update, and delete
 * user documents from the MongoDB `users` collection.
 *
 * @type {import("mongoose").Model}
 */
const userModel = mongoose.model("users", userSchema);

module.exports = userModel;