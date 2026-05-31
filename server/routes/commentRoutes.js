const express = require("express");
const router = express.Router();

const {
  addComment,
  getComments,
} = require("../controllers/commentController");

const authMiddleware = require("../middleware/authMiddleware");

// Add comment
router.post("/:discussionId", authMiddleware, addComment);

// Get comments
router.get("/:discussionId", getComments);

module.exports = router;