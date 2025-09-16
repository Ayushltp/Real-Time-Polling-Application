import { body, validationResult } from 'express-validator';

const validateUserCreation = [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
];

const validatePollCreation = [
    body('question').notEmpty().withMessage('Question is required'),
    body('options').isArray({ min: 1 }).withMessage('At least one option is required'),
    body('options.*').notEmpty().withMessage('Option text cannot be empty'),
];

const validateVote = [
    body('userId').notEmpty().withMessage('User ID is required'),
    body('pollOptionId').notEmpty().withMessage('Poll Option ID is required'),
];

const validationMiddleware = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

export {
    validateUserCreation,
    validatePollCreation,
    validateVote,
    validationMiddleware,
};
