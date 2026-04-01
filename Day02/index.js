// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes");

// const app = express(); // ✅ FIRST create app

// // middleware

// app.use(express.json()); 
// app.use(cors());

// // routes
// app.use("/api/test", require("./routes/testRoutes"));  //connects route middleware to Express application with base path
// app.use("/api/auth", authRoutes);

// // DB + Server start
// connectDB()
//   .then(() => {
//     app.listen(process.env.PORT, () => {
//       console.log("Server running on port: " + process.env.PORT);
//     });
//   })
//   .catch((err) => console.log("Error Occurred: " + err));


const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");
const roomRoutes = require("./routes/roomRoutes");
const bookingRoutes = require("./routes/bookingRoutes");



const app = express();

// middleware
app.use(express.json());
app.use(cors());

// routes
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api/test", testRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/bookings", bookingRoutes);

const PORT = process.env.PORT || 5000;

// DB + Server start
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port: ${PORT}`);
    });
  })
  .catch((err) => console.log("Error Occurred: " + err));

  



  