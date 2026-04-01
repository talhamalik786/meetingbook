const express = require("express");
const router = express.Router();

// const { createBooking,cancelBooking,getMyBookings,getRoomSchedule} = require("../controllers/bookingController");
const { createBooking, cancelBooking, getMyBookings, getRoomSchedule, getAllBookings,adminCancelBooking } = require("../controllers/bookingController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// protected route
router.post("/", authMiddleware, createBooking);
// cancel booking
router.patch("/:id/cancel", authMiddleware, cancelBooking);
router.get("/my", authMiddleware, getMyBookings);
router.get("/:roomId/schedule", getRoomSchedule);
router.get('/', authMiddleware, adminMiddleware, getAllBookings)

router.patch('/:id/admin-cancel', authMiddleware, adminMiddleware, adminCancelBooking)

module.exports = router



