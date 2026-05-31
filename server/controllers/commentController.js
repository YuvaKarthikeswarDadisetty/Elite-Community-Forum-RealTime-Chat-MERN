const Comment = require("../models/Comment");

// Add Comment
exports.addComment = async (req, res) => {
  try {
    const { text } = req.body;

    const comment = await Comment.create({
      text,
      user: req.user.id,
      discussion: req.params.discussionId,
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// Get Comments by Discussion
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      discussion: req.params.discussionId,
    })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};