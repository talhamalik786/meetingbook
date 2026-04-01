// middleware/adminMiddleware.js

const adminMiddleware = (req, res, next) => {
  // req.user comes from authMiddleware
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access only" });
  }

  next();
};

module.exports = adminMiddleware;