// routes/roomRoutes.js

// const express = require("express");
// const router = express.Router();

// const { createRoom, getRooms } = require("../controllers/roomControllers");

// const authMiddleware = require("../middleware/authMiddleware");
// const adminMiddleware = require("../middleware/adminMiddleware");

// // Create room (admin only)
// router.post("/", authMiddleware, adminMiddleware, createRoom);

// // Get all rooms (public)
// router.get("/", getRooms);

// module.exports = router;

const express = require("express");
const router = express.Router();

const { createRoom, getRooms, updateRoom, deleteRoom } = require("../controllers/roomControllers");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.get("/", getRooms);                                          // all users
router.post("/", authMiddleware, adminMiddleware, createRoom);      // admin only
router.put("/:id", authMiddleware, adminMiddleware, updateRoom);    // admin only
router.delete("/:id", authMiddleware, adminMiddleware, deleteRoom); // admin only

module.exports = router;