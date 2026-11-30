const userController = require('../controllers/userController');
const { Router } = require('express');
const { auth } = require('../middleware');

const router = new Router({ mergeParams: true });

router.get('/:userId', auth, userController.userGet);

router.delete('/:userId', auth, userController.userDelete);

module.exports = router;
