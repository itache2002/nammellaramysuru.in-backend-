const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

//for user registration
router.post('/register', userController.registerUser);
// for login
router.post('/login', userController.loginUser);

module.exports = router;