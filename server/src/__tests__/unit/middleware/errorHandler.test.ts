import { Request, Response, NextFunction } from 'express';
import { errorHandler, AppError } from '../../../middleware/errorHandler';

describe('errorHandler middleware', () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockNext: NextFunction;

  beforeEach(() => {
    mockReq = {};
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    mockNext = jest.fn();
  });

  it('should handle AppError with custom status and code', () => {
    const error = new AppError(400, 'VALIDATION_ERROR', 'Invalid input');

    errorHandler(error, mockReq as Request, mockRes as Response, mockNext);

    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({
      code: 'VALIDATION_ERROR',
      message: 'Invalid input'
    });
  });

  it('should handle AppError with 404 status', () => {
    const error = new AppError(404, 'NOT_FOUND', 'Resource not found');

    errorHandler(error, mockReq as Request, mockRes as Response, mockNext);

    expect(mockRes.status).toHaveBeenCalledWith(404);
    expect(mockRes.json).toHaveBeenCalledWith({
      code: 'NOT_FOUND',
      message: 'Resource not found'
    });
  });

  it('should handle file too large error', () => {
    const error = new Error('File too large');

    errorHandler(error, mockReq as Request, mockRes as Response, mockNext);

    expect(mockRes.status).toHaveBeenCalledWith(413);
    expect(mockRes.json).toHaveBeenCalledWith({
      code: 'FILE_TOO_LARGE',
      message: 'CV file exceeds maximum size of 1MB'
    });
  });

  it('should handle invalid file type error', () => {
    const error = new Error('Only .txt files are allowed');

    errorHandler(error, mockReq as Request, mockRes as Response, mockNext);

    expect(mockRes.status).toHaveBeenCalledWith(400);
    expect(mockRes.json).toHaveBeenCalledWith({
      code: 'INVALID_FILE_TYPE',
      message: 'Only .txt files are allowed for CV upload'
    });
  });

  it('should handle generic errors with 500 status', () => {
    const error = new Error('Unexpected error');

    errorHandler(error, mockReq as Request, mockRes as Response, mockNext);

    expect(mockRes.status).toHaveBeenCalledWith(500);
    expect(mockRes.json).toHaveBeenCalledWith({
      code: 'INTERNAL_ERROR',
      message: 'An unexpected error occurred'
    });
  });

  it('should handle errors without message', () => {
    const error = new Error();

    errorHandler(error, mockReq as Request, mockRes as Response, mockNext);

    expect(mockRes.status).toHaveBeenCalledWith(500);
    expect(mockRes.json).toHaveBeenCalledWith({
      code: 'INTERNAL_ERROR',
      message: 'An unexpected error occurred'
    });
  });
});
