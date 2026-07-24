const express = require("express");
const cookieParser = require("cookie-parser");

/**
 * Express application instance.
 *
 * Configures global middleware such as JSON body parsing and
 * cookie parsing, registers all application routes, and exports
 * the configured Express application.
 *
 * @module app
 */

const app = express();

/**
 * Parse incoming JSON request bodies.
 */
app.use(express.json());

/**
 * Parse cookies attached to incoming requests.
 */
app.use(cookieParser());

// Import application routes
const authRouter = require("./routes/auth.routes");

/**
 * Authentication routes.
 *
 * Base URL: /api/auth
 */
app.use("/api/auth", authRouter);

module.exports = app;