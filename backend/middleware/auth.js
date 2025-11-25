const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ msg: "Not authenticated" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "devsecret");

    req.user = { id: decoded.id };

    next();
  } catch (err) {
    console.log(err);
    res.status(401).json({ msg: "Invalid or expired token" });
  }
};
