const userController = require('../controllers/userController');
const { Router } = require('express');
const { registerValidator } = require('../validator');

const router = new Router();

router.post('/register', registerValidator, userController.userCreate);

router.post('/login', userController.userLogin);

module.exports = router;