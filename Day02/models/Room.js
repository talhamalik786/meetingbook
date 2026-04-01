// ================= ROOM MODEL =================

const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
   
    // Example: "Alpha Room"
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    
    // Example: "Floor 2 - Room 201"
    floor: {
      type: String,
      default: "",
    },

    
    // Example: 10 people
    capacity: {
      type: Number,
      required: true,
    },

    
    // Example: ["Projector", "Whiteboard"]
    amenities: {
      type: [String],
      default: [],
    },

    // 🔘 Whether room is active or not
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    
    timestamps: true,
  }
);

module.exports = mongoose.model("Room", roomSchema);