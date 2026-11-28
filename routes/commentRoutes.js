const commentController = require('../controllers/commentController');
const { Router } = require('express');
const { auth, isCommentOwner } = require('../middleware');
const { commentUpdateValidator, commentValidator } = require('../validator');

const router = new Router({ mergeParams: true });

router.get('/', commentController.commentListGet);

router.post('/', auth, commentValidator,  commentController.commentCreate);

router.get('/:commentId', commentController.commentRead);

router.put('/:commentId', auth, isCommentOwner, commentUpdateValidator, commentController.commentUpdate);

router.delete('/:commentId', auth, isCommentOwner, commentController.commentDelete);

module.exports = router;