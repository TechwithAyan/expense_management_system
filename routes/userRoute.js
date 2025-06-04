const express = require('express');
const { loginController, registerController } = require('../controllers/userController');

const router = express.Router();

// User Registration
router.post('/register', registerController);

// User Login
router.post('/login', loginController);

module.exports = router;
