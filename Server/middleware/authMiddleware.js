const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  try {
    let token;

    // token usually comes from headers
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ msg: "Not authorized, no token" });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // attach user to request
    req.user = decoded;

    next();

  } catch (err) {
    return res.status(401).json({ msg: "Token invalid or expired" });
  }
};

module.exports = { protect };