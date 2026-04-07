const jwt = require("jsonwebtoken");
const blacklistModel = require("../models/blacklist.model");

const getTokenFromRequest = (req) => {
    const cookieToken = req.cookies?.token;
    if (cookieToken) return cookieToken;

    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
        return authHeader.split(" ")[1];
    }

    return null;
};

const authUser = async (req, res, next) => {
    try {
        const token = getTokenFromRequest(req);

        if (!token) {
            return res.status(401).json({
                message: "Token not found",
            });
        }

        const blacklistedToken = await blacklistModel.findOne({ token });
        if (blacklistedToken) {
            return res.status(401).json({
                message: "Token is invalid or logged out",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;

        next();
    } catch (err) {
        return res.status(401).json({
            message: "Invalid token",
        });
    }
    
};


module.exports = { authUser };
