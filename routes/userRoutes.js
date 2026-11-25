const userController = require('../controllers/userController');
const { Router } = require('express');

const router = new Router({ mergeParams: true });

router.get('/:userId', userController.userGet);

module.exports = router;
