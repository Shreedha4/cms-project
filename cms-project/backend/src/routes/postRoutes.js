const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../config/multer");

const {
    createPost,
    getPosts,
    getPostById,
    updatePost,
    deletePost
} = require("../controllers/postController");

// Create Post
router.post("/", authMiddleware, upload.single("image"), createPost);

// Get All Posts
router.get("/", getPosts);

// Get Single Post
router.get("/:id", getPostById);

// Update Post
router.put("/:id", authMiddleware, updatePost);

// Delete Post
router.delete("/:id", authMiddleware, deletePost);

module.exports = router;