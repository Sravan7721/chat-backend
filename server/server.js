require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const mongoose = require("mongoose");
const socketIO = require("socket.io");

const authRoutes = require("./routes/auth");
const socketHandler = require("./socket");

const app = express();
const server = http.createServer(app);

const io = socketIO(server, {
  cors: { origin: "*" }
});

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"));

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);

socketHandler(io);

server.listen(5000, () =>
  console.log("Server running on port 5000")
);
