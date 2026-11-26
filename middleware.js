const passport = require('passport');
const ExpressError = require('./ExpressError');
const db = require('./db/queries');
const { validate: isUuid } = require('uuid');

exports.auth = passport.authenticate('jwt', { session: false });

exports.isPoster = function isPoster(req, res, next) {
    if (req.user.role === 'POSTER') return next();

    next(new ExpressError(401, 'Unauthorized'));
};

exports.isPostOwner = async function isPostOwner(req, res, next) {
    const { postId } = req.params;

    if (!isUuid(postId)) return next(new ExpressError(404, 'Post not found'));

    const post = await db.postGetById(postId);

    if (post.userId !== req.user.sub){ console.log('here'); return next(new ExpressError(401), 'Unauthorized'); }

    next();
};

exports.postOwnership = function (req, res, next) {
    const { userId } = req.body;

    if (userId !== req.user.sub) return next(new ExpressError(401, 'Bad Request'));

    next();
};