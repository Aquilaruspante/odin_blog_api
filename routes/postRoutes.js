const postController = require('../controllers/postController');
const { Router } = require('express');
const { auth, isPoster, isPostOwner } = require('../middleware');
const commentRouter = require('./commentRoutes'); 

const router = new Router({ mergeParams: true });

router.use('/:postId/comments', commentRouter);

router.get('/', postController.postListGet);

router.post('/', auth, isPoster, postController.postCreate);

router.get('/:postId', postController.postRead);

router.put('/:postId', auth, isPostOwner, postController.postUpdate);

router.delete('/:postId', auth, isPostOwner, postController.postDelete);

module.exports = router;
