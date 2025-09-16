const express = require('express');
const router = express.Router();
const voteController = require('../controller/votecontroller.js');

// Route to cast a vote for a poll option
router.post('/', (req, res) => voteController.castVote(req, res));

module.exports = router;
