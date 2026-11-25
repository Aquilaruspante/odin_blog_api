const userController = require('../controllers/userController');
const { Router } = require('express');

const router = new Router();

router.post('/register', userController.userCreate);

router.post('/login', userController.userLogin);

module.exports = router;