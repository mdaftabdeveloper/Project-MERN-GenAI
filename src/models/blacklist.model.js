const mongoose = require("mongoose");


/**
 * Blacklisted JWT token schema.
 *
 * Stores invalidated JWT tokens after user logout to prevent
 * them from being reused until they expire. Each document also
 * includes automatically managed `createdAt` and `updatedAt`
 * timestamps.
 *
 * @typedef {Object} BlacklistedToken
 * @property {string} token - JWT token that has been invalidated.
 * @property {Date} createdAt - Timestamp when the token was blacklisted.
 * @property {Date} updatedAt - Timestamp when the document was last updated.
 */
const blacklistTokenSchema = new mongoose.Schema({
    token: {
        type: String,
        required: [true, "token is required to be added in blacklist"]
    }
}, {
    timestamps: true
});


/**
 * Mongoose model for the blacklistTokens collection.
 *
 * Provides methods to store and query blacklisted JWT tokens
 * used for logout and token invalidation.
 *
 * @type {import("mongoose").Model}
 */
const tokenBlacklistModel = mongoose.model("blacklistTokens", blacklistTokenSchema);

module.exports = tokenBlacklistModel; 