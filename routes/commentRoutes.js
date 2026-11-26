const commentController = require('../controllers/commentController');
const { Router } = require('express');
const { auth, isCommentOwner } = require('../middleware');

const router = new Router({ mergeParams: true });

router.get('/', commentController.commentListGet);

router.post('/', auth,  commentController.commentCreate);

router.get('/:commentId', commentController.commentRead);

router.put('/:commentId', auth, isCommentOwner, commentController.commentUpdate);

router.delete('/:commentId', auth, isCommentOwner, commentController.commentDelete);

module.exports = router;