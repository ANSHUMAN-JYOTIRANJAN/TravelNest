const express = require("express");
const router  = express.Router();
// Get all posts
router.get("/", (req, res) => {
    res.send("GET for all posts");
});

// Show a single post
router.get("/:id", (req, res) => {
    res.send(`GET for post ${req.params.id}`);
});

// Create a post
router.post("/", (req, res) => {
    res.send("POST for posts");
});

// Delete a post
router.delete("/:id", (req, res) => {
    res.send(`DELETE for post ${req.params.id}`);
});

module.exports = router;
