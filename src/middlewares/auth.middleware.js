const jwt = require("jsonwebtoken");

/**
 * Authentication middleware.
 *
 * Verifies the JWT token stored in the request cookies. If the token is
 * valid, the decoded user payload is attached to `req.user` and the request
 * is forwarded to the next middleware. Otherwise, an unauthorized response
 * is returned.
 *
 * @function authUser
 * @param {import("express").Request} req - Express request object containing the authentication cookie.
 * @param {import("express").Response} res - Express response object used to send the API response.
 * @param {import("express").NextFunction} next - Express callback to pass control to the next middleware.
 * @returns {void}
 *
 * @response {401} Token not provided or token is invalid.
 *
 * @access Private
 */

function authUser(req, res, next) {

    const token = req.cookies.token;

    if (!token) {

        return res.status(401).json({
            message: "Token not provided"
        });
    }

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;
        next();

    } catch (err) {
        return res.status(401).json({
            message: "Invalid token"
        });
    }
}

module.exports = { authUser };