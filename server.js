/**
 * Application entry point.
 *
 * Loads environment variables, establishes the MongoDB database
 * connection, starts the Express server, and listens for incoming
 * HTTP requests.
 *
 * @module server
 */

require("dotenv").config();

const app = require("./src/app");
const connectToDB = require("./src/config/database");

/**
 * Initialize the database connection.
 */
connectToDB();

/**
 * Start the Express server.
 */
app.listen(3000, () => {
    console.log("Server is running on PORT 3000");
});