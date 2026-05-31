const express = require("express");
const router = express.Router();

const {
  createDiscussion,
  getDiscussions,
  getDiscussionById,
  deleteDiscussion,
} = require("../controllers/discussionController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, createDiscussion);
router.get("/", getDiscussions);
router.get("/:id", getDiscussionById);
router.delete("/:id", authMiddleware, deleteDiscussion);

module.exports = router;