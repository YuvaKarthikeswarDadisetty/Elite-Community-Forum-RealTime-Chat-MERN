const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    text: String,
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    roomId: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", messageSchema);