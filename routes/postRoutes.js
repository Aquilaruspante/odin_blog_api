const postController = require('../controllers/postController');
const { Router } = require('express');
const { auth, isPoster, isPostOwner, postOwnership } = require('../middleware');

const router = new Router();

router.get('/', postController.postListGet);

router.post('/', auth, isPoster, postOwnership, postController.postCreate);

router.get('/:postId', postController.postRead);

router.put('/:postId', auth, isPostOwner, postController.postUpdate);

router.delete('/:postId', auth, isPostOwner, postController.postDelete);

module.exports = router;
