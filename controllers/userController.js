const db = require('../db/queries');
const bcrypt = require('bcrypt');
const ExpressError = require('../ExpressError');
const jwt = require('jsonwebtoken');
const { matchedData, validationResult } = require('express-validator');

// For this curriculum project the specification says to store JWT in the client's browser localstorage (this makes the app not secure).
// Logout will involve just removing the token from the storage so no need to implement a backend route for it.

exports.userLogin = async function userLogin(req, res, next) {
    const result = validationResult(req);

    if (result.isEmpty()) {
        const { username, password } = req.body;

        const user = await db.userGetByUsername(username);
        
        if (!user) return next(new ExpressError(401, 'Wrong Credentials'));

        bcrypt.compare(password, user.hashPW, (err, result) => {
            if (err) {
                console.log('Error: ', err);
                return next(new ExpressError());
            };

            if (!result) return next(new ExpressError(401, 'Wrong Credentials'));

            jwt.sign({ sub: user.id, username: user.username, role: user.role }, process.env.JWT_SECRET, { expiresIn: '2 days' }, (err, token) => {
                res.status(200).json({ auth: 'success', token});
            });
        })
    } else {
        res.status(400).json({ error: result.array() });
    };
};

exports.userCreate = function userCreate(req, res, next) {
    const result = validationResult(req);

    if (result.isEmpty()) {
        const { username, email, password, role } = matchedData(req);
        console.log('role: ', role)

        if (!username || !email || !password) return next(new ExpressError(400, 'Bad Request'));

        const saltRounds = 10;
        bcrypt.hash(password, saltRounds, async (err, hash) => {
            if (err) return next(new ExpressError());
            
            try {
                const user = await db.userCreate(username, email, hash, role);
                res.status(201).json({ user });
            } catch (err) {
                if (err.code === 'P2002') return (next(new ExpressError(409, 'Username or email already in use')));
                return next(new ExpressError());
            };
        });
    } else {
        res.status(400).json({ error: result.array() });
    };
};

exports.userGet = async function userGet(req, res, next) {
    const { userId } = req.params;

    try {
        const user = await db.userGetById(userId);
        
        if (!user) return next(new ExpressError(404, 'User not found'));

        res.status(200).json({ user });
    } catch (err) {
        console.log('Error: ', err)
        return next(new ExpressError());
    };
};

exports.userDelete = async function userDelete(req, res, next) {
    const { userId } = req.params;

    if (req.user.sub !== userId) return next(new ExpressError(401, 'Unauthorized!'));

    try {
        await db.userDeleteById(userId);
        res.status(204).end();
    } catch (err) {
        console.log(err)
        next(new ExpressError(500, 'Failed to delete Item'));
    };
};