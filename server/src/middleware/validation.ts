import { Request, Response, NextFunction } from 'express';

export const validateEmail = (req: Request, res: Response, next: NextFunction): void => {
  const { email } = req.body;

  if (!email || typeof email !== 'string') {
    res.status(400).json({
      code: 'INVALID_EMAIL',
      message: 'Email is required'
    });
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    res.status(400).json({
      code: 'INVALID_EMAIL',
      message: 'Invalid email format'
    });
    return;
  }

  next();
};

export const validateCVFile = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.file) {
    res.status(400).json({
      code: 'MISSING_CV',
      message: 'CV file is required'
    });
    return;
  }

  if (req.file.size === 0) {
    res.status(400).json({
      code: 'EMPTY_CV',
      message: 'CV file cannot be empty'
    });
    return;
  }

  next();
};
