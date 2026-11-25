const db = require('../db/queries');
const bcrypt = require('bcrypt');
const ExpressError = require('../ExpressError');

exports.userCreate = function userCreate(req, res, next) {
    const { username, email, password, role } = req.body;

    if (!username || !email || !password) return next(new ExpressError(400, 'Bad Request'));

    const saltRounds = 10;
    bcrypt.hash(password, saltRounds, async (err, hash) => {
        if (err) return next(new ExpressError());    
        const user = await db.userCreate(username, email, hash, role);

        res.status(200).json({ user });
    });
};

exports.userGet = async function userGet(req, res, next) {
    const { userId } = req.params;

    try {
        const user = await db.userGetById(userId);
    } catch (err) {
        console.log('Error: ', err)
        return next(new ExpressError());
    };
    
    if (!user) return next(new ExpressError(404, 'User not found'));
    
    res.status(200).json({ user });
};