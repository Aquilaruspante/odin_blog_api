const { body } = require('express-validator');

exports.registerValidator = [
    body('username')
        .trim()
        .notEmpty().withMessage('Username field is required!')
        .isLength({ min: 5, max: 20 }).withMessage('Username must be between 5 and 20 characters!'),
    body('email')
        .trim()
        .toLowerCase()
        .isEmail().withMessage('Insert a valid email!'),
    body('password')
        .trim()
        .isStrongPassword({
            minLength: 8,
            minUppercase: 1,
            minLowercase: 1,
            minSymbols: 0
        }).withMessage('Password must be min 8 charachters of which at least 1 upper case and 1 number'),
    body('role')
        .optional()
];

exports.loginValidator = [
    body('username')
        .trim()
        .notEmpty().withMessage('Username is required'),
    body('password')
        .trim()
        .notEmpty().withMessage('Password is required')
];

exports.postValidator = [
    body('title')
        .trim()
        .notEmpty().withMessage('Title is required!'),
    body('body')
        .trim()
        .notEmpty().withMessage('Post body is required!')
        .isLength({ min: 20 }).withMessage('Post must be at least 20 characters!')
];

exports.postUpdateValidator = [
    body('title')
        .optional(),
    body('body')
        .optional()
        .isLength({ min: 20 }).withMessage('Post must be at least 20 characters!'),
    body('published')
        .optional()
        .isBoolean()
];

exports.commentValidator = [
    body('body')
        .trim()
        .notEmpty().withMessage('Comment body is required!')
];

exports.commentUpdateValidator = [
    body('body')
        .optional()
];