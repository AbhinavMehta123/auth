const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Public protected route
router.get("/profile", protect, (req, res) => {
  res.json({
    msg: "User profile accessed",
    user: req.user
  });
});

// 🔥 ADMIN ONLY ROUTE
router.get("/admin", protect, authorizeRoles("admin"), (req, res) => {
  res.json({
    msg: "Welcome Admin 👑",
    secretData: "This is confidential admin data"
  });
});

module.exports = router;