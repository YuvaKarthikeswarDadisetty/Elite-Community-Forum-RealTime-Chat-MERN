const Message = require("../models/Message");

const socketHandler = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // Join room
    socket.on("joinRoom", (roomId) => {
      socket.join(roomId);
      console.log(`User joined room: ${roomId}`);
    });

    // Send message
    socket.on("sendMessage", async ({ roomId, text, userId }) => {
      try {
        const message = await Message.create({
          text,
          user: userId,
          roomId,
        });

        const populatedMsg = await message.populate("user", "name");

        io.to(roomId).emit("receiveMessage", populatedMsg);
      } catch (error) {
        console.error(error);
      }
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};

module.exports = socketHandler;