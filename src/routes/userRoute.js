const express = require('express');
const { register, getAllUsers } = require('../Controllers/UserController');

const router = express.Router();

// POST /api/users/register
router.post('/register', register);

// GET /api/users
router.get('/', getAllUsers);

module.exports = router;
