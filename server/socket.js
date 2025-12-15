const Message = require("./models/Message");

let onlineUsers = {};

module.exports = (io) => {
  io.on("connection", (socket) => {

    socket.on("join", ({ username, room }) => {
      onlineUsers[socket.id] = username;
      socket.join(room);
      io.emit("online-users", Object.values(onlineUsers));
    });

    socket.on("typing", (username) => {
      socket.broadcast.emit("typing", username);
    });

    socket.on("send-message", async (data) => {
      const msg = await Message.create(data);
      io.to(data.room).emit("receive-message", msg);
    });

    socket.on("disconnect", () => {
      delete onlineUsers[socket.id];
      io.emit("online-users", Object.values(onlineUsers));
    });

  });
};
