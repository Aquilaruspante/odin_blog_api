const userController = require('../controllers/userController');
const { Router } = require('express');
const { registerValidator, loginValidator } = require('../validator');

const router = new Router();

router.post('/register', registerValidator, userController.userCreate);

router.post('/login', loginValidator, userController.userLogin);

module.exports = router;