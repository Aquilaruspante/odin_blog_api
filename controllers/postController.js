const db = require('../db/queries');
const ExpressError = require('../ExpressError');
const { validate: isUuid } = require('uuid');
const { validationResult, matchedData } = require('express-validator');
const e = require('express');

exports.postCreate = async function postCreate(req, res, next) {
    const result = validationResult(req);

    if (result.isEmpty()) {
        const { title, body } = matchedData(req);
        const userId = req.user.sub;

        if (!title || !body ) return next(new ExpressError(400, 'Incomplete data'));

        try {
            const post = await db.postCreate(title, body, userId);
            res.status(201).json({ message: 'Post succesfully created', post});
        } catch (err) {
            console.log('Error: ', err);
            return next(new ExpressError());
        };
    } else {
        res.status(400).json({ error: result.array() });
    };
};

exports.postRead = async function postRead(req, res, next) {
    const { postId } = req.params;

    if (!isUuid(postId)) return next(new ExpressError(404, 'Post not found'));

    try {
        const post = await db.postGetById(postId);
        res.status(200).json({ post });
    } catch (err) {
        console.log('Error: ', err);
        next(new ExpressError(404, 'Post not found'));
    };
};

exports.postUpdate = async function(req, res, next) {
    const result = validationResult(req);

    if (result.isEmpty()) {
        const { postId } = req.params;
        const { title, body, published } = matchedData(req);

        if (!isUuid(postId)) return next(new ExpressError(404, 'Post not found'));

        const newPublished = published ? true : false;

        try {
            const post = await db.postUpdate(postId, title, body, newPublished);
            res.status(200).json({ message: 'post succesfully updated', post});
        } catch (err) {
            console.log('Error: ', err);

            next(new ExpressError());
        };
    } else {
        res.status(400).json({ error: result.array() });
    };
};

exports.postDelete = async function postDelete(req, res, next) {
    const { postId } = req.params;
    if (!isUuid(postId)) return next(new ExpressError(404, 'Post not found'));

    try {
        const post = await db.postDeleteById(postId);
        res.status(204).end();
    } catch (err) {
        console.log('Error: ', err);
        next(new ExpressError());
    };
};

exports.postListGet = async function postListGet(req, res, next) {
    try {
        const posts = await db.postListGet();
        res.status(200).json({ message: 'query succesfull', posts });
    } catch (err) {
        console.log('Error: ', err);
        next(new ExpressError());
    };
};