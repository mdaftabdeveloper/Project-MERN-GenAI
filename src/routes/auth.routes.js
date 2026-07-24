const { Router } = require("express");

const authRouter = Router();
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");


/**
 * @route   POST /api/auth/register  (Route path depends on how you mount your router)
 * @desc    Register a new user in the system
 * @access  Public
 * 
 * @param {import('express').Request} req - Express request object.
 * @param {Object} req.body - User registration payload.
 * @param {string} req.body.username - Desired username for the new account.
 * @param {string} req.body.email - Valid email address of the user.
 * @param {string} req.body.password - Account password (unhashed/plain text).
 * @param {import('express').Response} res - Express response object.
 * 
 * @returns {Promise<void>} Returns JSON response:
 * - **201 Created**: Registration successful with user info / token.
 * - **400 Bad Request**: Validation failure (e.g., missing fields, weak password) or email/username already exists.
 * - **500 Internal Server Error**: Database failure or server-side issue.
 */

authRouter.post("/register", authController.registerUserController);


/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user and log in (issues JWT token in cookie)
 * @access  Public
 * 
 * @param {import('express').Request} req - Express request object.
 * @param {Object} req.body - User login credentials.
 * @param {string} req.body.email - Registered email address.
 * @param {string} req.body.password - Account password (plain text).
 * @param {import('express').Response} res - Express response object.
 * 
 * @returns {Promise<void>} Returns JSON response:
 * - **200 OK**: Login successful. Returns user data and sets JWT token in HTTP-only cookie.
 * - **400 Bad Request**: Invalid email or password / missing credentials.
 * - **500 Internal Server Error**: Database connection or server issue.
 */

authRouter.post("/login", authController.loginUserController);

/**
 * @route GET /api/auth/logout
 * @description Logout the authenticated user by blacklisting the current JWT token
 * and clearing the authentication cookie.
 * @access Public
 */
authRouter.get("/logout", authController.logoutUserController);


/**
 * Get the authenticated user's profile.
 *
 * This route is protected by the authentication middleware.
 * It verifies the user's JWT token, retrieves the user's
 * profile information from the database, and returns the
 * user's basic details.
 *
 * @route GET /api/auth/get-me
 * @middleware authUser
 * @access Private
 */
authRouter.get("/get-me", authMiddleware.authUser, authController.getMeController);

module.exports = authRouter;