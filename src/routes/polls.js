const express = require('express');
const router = express.Router();
const pollController = require('../controller/pollcontroller.js');

// Create a new poll with options
router.post('/', (req, res) => pollController.createPoll(req, res));

// Get a poll by ID with its options and votes
router.get('/:id', (req, res) => pollController.getPoll(req, res));

module.exports = router;
