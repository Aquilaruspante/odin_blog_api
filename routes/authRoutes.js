const userController = require('../controllers/userController');
const { Router } = require('express');

const router = new Router();

router.post('/register', userController.userCreate);

module.exports = router;