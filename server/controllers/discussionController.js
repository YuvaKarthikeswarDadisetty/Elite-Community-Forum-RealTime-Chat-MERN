const Discussion = require("../models/Discussion");

// Create Discussion
exports.createDiscussion = async (req, res) => {
  try {
    const { title, content } = req.body;

    const discussion = await Discussion.create({
      title,
      content,
      user: req.user.id,
    });

    res.status(201).json(discussion);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// Get All Discussions
exports.getDiscussions = async (req, res) => {
  try {
    const discussions = await Discussion.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(discussions);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// Get Single Discussion
exports.getDiscussionById = async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id)
      .populate("user", "name email");

    res.json(discussion);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// Delete Discussion
exports.deleteDiscussion = async (req, res) => {
  try {
    await Discussion.findByIdAndDelete(req.params.id);
    res.json({ msg: "Discussion deleted" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};