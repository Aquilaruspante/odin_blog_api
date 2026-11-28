const passport = require('passport');
const ExpressError = require('./ExpressError');
const db = require('./db/queries');
const { validate: isUuid } = require('uuid');

exports.auth = passport.authenticate('jwt', { session: false });

/* -------------------------------- Post ---------------------------------*/

exports.isPoster = function isPoster(req, res, next) {
    if (req.user.role === 'POSTER') return next();

    next(new ExpressError(401, 'Unauthorized'));
};

exports.isPostOwner = async function isPostOwner(req, res, next) {
    const { postId } = req.params;

    if (!isUuid(postId)) return next(new ExpressError(404, 'Post not found'));

    const post = await db.postGetById(postId);

    if (!post) return next(new ExpressError(404, 'Post not found!'));

    if (post.userId !== req.user.sub){ console.log('here'); return next(new ExpressError(401), 'Unauthorized'); }

    next();
};

/*-------------------------------- Comment --------------------------------*/

exports.isCommentOwner = async function isCommentOwner(req, res, next) {
    const { postId, commentId } = req.params;

    if (!isUuid(postId)) return next(new ExpressError(404, 'Comment not found'));

    const comment = await db.commentGetById(postId, parseInt(commentId));

    if (comment.userId !== req.user.sub) return next(new ExpressError(401, 'Unauthorized')); 

    next();
};