const db = require('../db/queries');
const ExpressError = require('../ExpressError');
const { validate: isUuid } = require('uuid');
const { validationResult, matchedData } = require('express-validator');

exports.commentCreate = async function commentCreate(req, res, next) {
    const result = validationResult(req);

    if (result.isEmpty()) {
        const { postId } = req.params;
        const { body } = matchedData(req);

        const userId = req.user.sub;

        if (!userId) return next(new ExpressError(401, 'Unauthorized'));

        if (!body || !postId) return next(new ExpressError(400, 'Incomplete data'));

        if (!isUuid(userId) || !isUuid(postId)) return next(new ExpressError(400, 'Bad Request'));

        try {
            const comment = await db.commentCreate(body, userId, postId);
            res.status(201).json({ message: 'Comment succesfully created', comment});
        } catch (err) {
            console.log('Error: ', err);
            return next(new ExpressError());
        };
    } else {
        res.status(400).json({ errors: result.array() });
    };
};

exports.commentListGet = async function commentListGet(req, res, next) {
    const { postId } = req.params;

    if (!isUuid(postId)) return next(new ExpressError(400, 'Invalid Data'));

    try {
        const comments = await db.commentListGet(postId);
        res.status(200).json({ message: 'query succesfull', comments });
    } catch (err) {
        console.log('Error: ', err);
        next(new ExpressError());
    };
};

exports.commentRead = async function commentRead(req, res, next) {
    const { postId, commentId } = req.params;

    if (!isUuid(postId)) return next(new ExpressError(404, 'Comment not found'));

    try {
        const comment = await db.commentGetById(postId, parseInt(commentId));
        res.status(200).json({ comment });
    } catch (err) {
        console.log('Error: ', err);
        next(new ExpressError(404, 'Comment not found'));
    };
};

exports.commentUpdate = async function(req, res, next) {
    const result = validationResult(req);

    if (result.isEmpty()) {
        const { postId, commentId } = req.params;
        const { body } = matchedData(req);

        if (!isUuid(postId)) return next(new ExpressError(404, 'Post not found'));

        try {
            const comment = await db.commentUpdate(postId, parseInt(commentId), body);
            res.status(200).json({ message: 'comment succesfully updated', comment });
        } catch (err) {
            console.log('Error: ', err);

            next(new ExpressError());
        };
    } else {
        res.status(400).json({ error: result.array() });
    };
};

exports.commentDelete = async function commentDelete(req, res, next) {
    const { postId, commentId } = req.params;
    if (!isUuid(postId)) return next(new ExpressError(404, 'Post not found'));

    try {
        const comment = await db.commentDeleteById(postId, parseInt(commentId));
        res.status(204).end();
    } catch (err) {
        console.log('Error: ', err);
        next(new ExpressError());
    };
};

