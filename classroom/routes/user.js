const express = require("express");
const router = express.Router();

// GET all users
router.get("/", (req, res) => {
    res.send("GET for all users");
});

// GET a specific user
router.get("/:id", (req, res) => {
    res.send(`GET for user ${req.params.id}`);
});

// Create a new user
router.post("/", (req, res) => {
    res.send("POST for users");
});

// Delete a user
router.delete("/:id", (req, res) => {
    res.send(`DELETE for user ${req.params.id}`);
});

module.exports = router;
