const jwt = require("jsonwebtoken");
require("dotenv").config();

const verifyToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({status: false,message: "No token provided"});
        }
  
        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({  status: false,message: "Invalid token format" });
        }

        const decode = jwt.verify(token, process.env.SecKey);
        req.user = decode.user
        next();

    } catch (error) {
        return res.status(401).json({ status: false, message: error.message });
    }
};

module.exports = verifyToken;