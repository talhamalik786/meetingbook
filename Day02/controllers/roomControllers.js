// controllers/roomController.js

// const Room = require("../models/Room");

// // Create Room (admin only)
// const createRoom = async (req, res) => {
//   try {
//     const { name, floor, capacity, amenities } = req.body;

//     if (!name || !capacity) {
//       return res.status(400).json({ message: "Name and capacity required" });
//     }

//     const existing = await Room.findOne({ name });
//     if (existing) {
//       return res.status(400).json({ message: "Room already exists" });
//     }

//     const room = await Room.create({
//       name,
//       floor,
//       capacity,
//       amenities
//     });

//     // res.status(201).json(room);
//     res.json({
//     message: "Room created",
//     room
//      });

//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };


// // Get all active rooms
// const getRooms = async (req, res) => {
//   try {
//     const rooms = await Room.find({ isActive: true });
//     res.json(rooms);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// module.exports = { createRoom, getRooms };

const Room = require("../models/Room"); // ← ADD THIS LINE

const createRoom = async (req, res) => {
  try {
    const { name, floor, capacity, amenities } = req.body;

    if (!name || !capacity) {
      return res.status(400).json({ message: "Name and capacity required" });
    }

    const existing = await Room.findOne({ name });
    if (existing) {
      return res.status(400).json({ message: "Room already exists" });
    }

    const room = await Room.create({ name, floor, capacity, amenities });

    res.json({ message: "Room created", room });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find({ isActive: true });
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── NEW: Update room (admin only)
const updateRoom = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, floor, capacity, amenities } = req.body;

    const room = await Room.findByIdAndUpdate(
      id,
      { name, floor, capacity, amenities },
      { new: true }  // returns updated document
    );

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    res.json({ message: "Room updated", room });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── NEW: Delete room (admin only) — hard delete
const deleteRoom = async (req, res) => {
  try {
    const { id } = req.params;

    const room = await Room.findByIdAndDelete(id);

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    res.json({ message: "Room deleted successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createRoom, getRooms, updateRoom, deleteRoom };