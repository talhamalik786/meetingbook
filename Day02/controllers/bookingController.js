const Booking = require("../models/Booking");

// convert "HH:MM" → minutes
const toMinutes = (time) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

const createBooking = async (req, res) => {
  try {
    const { roomId, date, startTime, endTime } = req.body;

    if (!roomId || !date || !startTime || !endTime) {
      return res.status(400).json({ message: "All fields required" });
    }

    const newStart = toMinutes(startTime);
    const newEnd = toMinutes(endTime);

    // invalid range check
    if (newStart >= newEnd) {
      return res.status(400).json({ message: "Invalid time range" });
    }

    // prevent past booking
    const now = new Date();
    const bookingDateTime = new Date(`${date}T${startTime}:00`);

    if (bookingDateTime < now) {
      return res.status(400).json({
        message: "Cannot book in the past"
      });
    }

    const existingBookings = await Booking.find({
      roomId,
      date,
      status: "confirmed"
    });

    for (let booking of existingBookings) {
      const existingStart = toMinutes(booking.startTime);
      const existingEnd = toMinutes(booking.endTime);

      if (newStart < existingEnd && newEnd > existingStart) {
        return res.status(409).json({
          message: "Room already booked for this time"
        });
      }
    }

    const booking = await Booking.create({
      roomId,
      userId: req.user.id,
      date,
      startTime,
      endTime
    });

    res.status(201).json({
      message: "Booking successful",
      data: booking
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// controllers/bookingController.js

const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // only owner can cancel
    if (booking.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // already cancelled
    if (booking.status === "cancelled") {
      return res.status(400).json({ message: "Booking already cancelled" });
    }

    booking.status = "cancelled";
    await booking.save();

    res.json({
      message: "Booking cancelled successfully",
      data: booking
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      userId: req.user.id
    }).populate("roomId");

    res.json({
      count: bookings.length,
      data: bookings
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// controllers/bookingController.js

// const getRoomSchedule = async (req, res) => {
//   try {
//     const { roomId } = req.params;
//     const { date } = req.query;

//     if (!roomId || !date) {
//       return res.status(400).json({ message: "RoomId and date required" });
//     }

//     const startDay = 7 * 60;
//     const endDay = 18 * 60;

//     const bookings = await Booking.find({
//       roomId,
//       date,
//       status: "confirmed"
//     });

//     const toMinutes = (time) => {
//       const [h, m] = time.split(":").map(Number);
//       return h * 60 + m;
//     };

//     const formatTime = (mins) => {
//       const h = Math.floor(mins / 60).toString().padStart(2, "0");
//       const m = (mins % 60).toString().padStart(2, "0");
//       return `${h}:${m}`;
//     };

//     const bookedSlots = bookings.map(b => ({
//       start: toMinutes(b.startTime),
//       end: toMinutes(b.endTime)
//     }));

//     bookedSlots.sort((a, b) => a.start - b.start);

//     let result = [];
//     let current = startDay;

//     for (let slot of bookedSlots) {
//       // free slot
//       if (current < slot.start) {
//         result.push({
//           start: formatTime(current),
//           end: formatTime(slot.start),
//           status: "free"
//         });
//       }

//       // booked slot
//       result.push({
//         start: formatTime(slot.start),
//         end: formatTime(slot.end),
//         status: "booked"
//       });

//       current = Math.max(current, slot.end);
//     }

//     // last free slot
//     if (current < endDay) {
//       result.push({
//         start: formatTime(current),
//         end: formatTime(endDay),
//         status: "free"
//       });
//     }

//     res.json({
//       date,
//       slots: result
//     });

//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };
const getRoomSchedule = async (req, res) => {
  try {
    const { roomId } = req.params;
    const { date } = req.query;

    if (!roomId || !date) {
      return res.status(400).json({ message: "RoomId and date required" });
    }

    const toMinutes = (time) => {
      const [h, m] = time.split(":").map(Number);
      return h * 60 + m;
    };

    const formatTime = (mins) => {
      const h = Math.floor(mins / 60).toString().padStart(2, "0");
      const m = (mins % 60).toString().padStart(2, "0");
      return `${h}:${m}`;
    };

    // working hours
    const startDay = 9 * 60;
    const endDay = 18 * 60;

    // slot size = 30 min
    const SLOT = 30;

    const bookings = await Booking.find({
      roomId,
      date,
      status: "confirmed"
    });

    // convert bookings
    const bookedSlots = bookings.map(b => ({
      start: toMinutes(b.startTime),
      end: toMinutes(b.endTime)
    }));

    let slots = [];

    for (let time = startDay; time < endDay; time += SLOT) {
      let isBooked = false;

      for (let b of bookedSlots) {
        if (time < b.end && time + SLOT > b.start) {
          isBooked = true;
          break;
        }
      }

      slots.push({
        time: formatTime(time),
        status: isBooked ? "booked" : "free"
      });
    }

    res.json({
      date,
      slots
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('roomId')   // get room details
      .populate('userId', 'name email')  // get user name + email only
      .sort({ createdAt: -1 })  // newest first

    res.json({
      count: bookings.length,
      data: bookings
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
const adminCancelBooking = async (req, res) => {
  try {
    const { id } = req.params

    const booking = await Booking.findById(id)

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" })
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: "Booking already cancelled" })
    }

    booking.status = 'cancelled'
    await booking.save()

    res.json({
      message: "Booking cancelled by admin",
      data: booking
    })

  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

module.exports = { createBooking, cancelBooking, getMyBookings, getRoomSchedule, getAllBookings, adminCancelBooking }

// module.exports = { createBooking, cancelBooking, getMyBookings, getRoomSchedule, getAllBookings }
// module.exports = { createBooking,cancelBooking,getMyBookings,getRoomSchedule};

