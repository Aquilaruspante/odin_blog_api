const db = require('../db/queries');
const bcrypt = require('bcrypt');
const ExpressError = require('../ExpressError');

exports.userCreate = function userCreate(req, res, next) {
    const { username, email, password, role } = req.body;

    const saltRounds = 10;
    bcrypt.hash(password, saltRounds, async (err, hash) => {
        if (err) return next(new ExpressError(500, 'Failed to create user'));
        const user = await db.userCreate(username, email, hash, role);

        res.status(200).json({ user });
    });
};

exports.userGet = async function userGet(req, res, next) {
    const { userId } = req.params;

    const user = await db.userGetById(userId);
    
    if (!user) return next(404, 'User not found');
    
    res.status(200).json({ user });
};