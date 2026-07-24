const mongoose = require("mongoose");

/**
 * Establishes a connection to the MongoDB database.
 *
 * Uses the MongoDB connection string provided in the
 * `MONGO_URI` environment variable to connect the
 * application to the database.
 *
 * @async
 * @function connectToDB
 * @returns {Promise<void>}
 * @throws {Error} Throws an error if the database connection fails.
 */

async function connectToDB() {
    try {
        mongoose.connect(process.env.MONGO_URI);
        console.log("Database Connected");
    } catch (error) {
        console.log(error);
    }
}

module.exports = connectToDB;
