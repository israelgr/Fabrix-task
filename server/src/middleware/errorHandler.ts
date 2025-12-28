import { Request, Response, NextFunction } from 'express';

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public code: string,
    message: string
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error(`[ERROR] ${err.message}`, err.stack);

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      code: err.code,
      message: err.message
    });
    return;
  }

  if (err.message === 'File too large') {
    res.status(413).json({
      code: 'FILE_TOO_LARGE',
      message: 'CV file exceeds maximum size of 1MB'
    });
    return;
  }

  if (err.message === 'Only .txt files are allowed') {
    res.status(400).json({
      code: 'INVALID_FILE_TYPE',
      message: 'Only .txt files are allowed for CV upload'
    });
    return;
  }

  res.status(500).json({
    code: 'INTERNAL_ERROR',
    message: 'An unexpected error occurred'
  });
};
