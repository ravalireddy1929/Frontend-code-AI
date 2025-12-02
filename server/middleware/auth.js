const jwt = require("jsonwebtoken");

const SECRET = process.env.JWT_SECRET || "supersecretkey";

module.exports = function auth(req, res, next) {
  try {
    const token = req.cookies?.token || (req.headers.authorization?.split(" ")[1]);
    if (!token) return res.status(401).json({ error: "Unauthorized" });
    const decoded = jwt.verify(token, SECRET);
    req.userId = decoded.userId;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};


