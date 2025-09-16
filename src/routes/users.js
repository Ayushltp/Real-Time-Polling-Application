const express = require('express');
const router = express.Router();
const userController = require('../controller/usercontroller.js');

router.post('/', (req, res) => userController.createUser(req, res));
router.get('/', (req, res) => userController.listUsers(req, res));

module.exports = router;
