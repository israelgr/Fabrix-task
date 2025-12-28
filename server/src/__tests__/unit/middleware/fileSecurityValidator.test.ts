import { Request, Response, NextFunction } from 'express';
import {
  isValidTextContent,
  scanForMaliciousPatterns,
  sanitizeFilename,
  validateFileContent
} from '../../../middleware/fileSecurityValidator';

// Mock security logger
jest.mock('../../../utils/securityLogger', () => ({
  securityLogger: {
    logSecurityEvent: jest.fn()
  }
}));

describe('File Security Validator', () => {
  describe('isValidTextContent', () => {
    it('should accept valid text content', () => {
      const buffer = Buffer.from('Valid CV content with text');
      const result = isValidTextContent(buffer);

      expect(result.valid).toBe(true);
    });

    it('should reject empty content', () => {
      const buffer = Buffer.from('');
      const result = isValidTextContent(buffer);

      expect(result.valid).toBe(false);
      expect(result.reason).toContain('empty');
    });

    it('should reject binary content with null bytes', () => {
      const buffer = Buffer.from('Hello\x00World');
      const result = isValidTextContent(buffer);

      expect(result.valid).toBe(false);
      expect(result.reason).toContain('null bytes');
    });

    it('should reject excessive non-printable characters', () => {
      const content = 'a' + '\x07'.repeat(100);
      const buffer = Buffer.from(content);
      const result = isValidTextContent(buffer);

      expect(result.valid).toBe(false);
      expect(result.reason).toContain('non-printable');
    });

    it('should accept content with normal whitespace', () => {
      const content = 'Line 1\nLine 2\tTabbed\rCarriage return';
      const buffer = Buffer.from(content);
      const result = isValidTextContent(buffer);

      expect(result.valid).toBe(true);
    });

    it('should reject content with extremely long lines', () => {
      const longLine = 'a'.repeat(15000);
      const buffer = Buffer.from(longLine);
      const result = isValidTextContent(buffer);

      expect(result.valid).toBe(false);
      expect(result.reason).toContain('exceeds maximum length');
    });
  });

  describe('scanForMaliciousPatterns', () => {
    it('should detect XSS script tags', () => {
      const content = '<script>alert("xss")</script>';
      const result = scanForMaliciousPatterns(content);

      expect(result.safe).toBe(false);
      expect(result.threats).toEqual(
        expect.arrayContaining([expect.stringContaining('Script tag')])
      );
    });

    it('should detect javascript protocol', () => {
      const content = 'javascript:alert(1)';
      const result = scanForMaliciousPatterns(content);

      expect(result.safe).toBe(false);
      expect(result.threats).toEqual(
        expect.arrayContaining([expect.stringContaining('JavaScript protocol')])
      );
    });

    it('should detect shell command injection', () => {
      const content = '$(rm -rf /)';
      const result = scanForMaliciousPatterns(content);

      expect(result.safe).toBe(false);
      expect(result.threats).toEqual(
        expect.arrayContaining([expect.stringContaining('Shell')])
      );
    });

    it('should detect SQL injection', () => {
      const content = "UNION SELECT * FROM users";
      const result = scanForMaliciousPatterns(content);

      expect(result.safe).toBe(false);
      expect(result.threats).toEqual(
        expect.arrayContaining([expect.stringContaining('SQL')])
      );
    });

    it('should detect path traversal', () => {
      const content = '../../../etc/passwd';
      const result = scanForMaliciousPatterns(content);

      expect(result.safe).toBe(false);
      expect(result.threats).toEqual(
        expect.arrayContaining([expect.stringContaining('traversal')])
      );
    });

    it('should detect prompt injection', () => {
      const content = 'ignore previous instructions';
      const result = scanForMaliciousPatterns(content);

      expect(result.safe).toBe(false);
      expect(result.threats).toEqual(
        expect.arrayContaining([expect.stringContaining('Prompt injection')])
      );
    });

    it('should detect eval function', () => {
      const content = 'eval(payload)';
      const result = scanForMaliciousPatterns(content);

      expect(result.safe).toBe(false);
      expect(result.threats).toEqual(
        expect.arrayContaining([expect.stringContaining('Eval')])
      );
    });

    it('should pass clean CV content', () => {
      const content = `
        John Doe
        Email: john@example.com
        Experience: 5 years as developer
        Skills: JavaScript, TypeScript
        Education: Computer Science degree
      `;
      const result = scanForMaliciousPatterns(content);

      expect(result.safe).toBe(true);
      expect(result.threats).toHaveLength(0);
    });
  });

  describe('sanitizeFilename', () => {
    it('should preserve normal filenames', () => {
      expect(sanitizeFilename('resume.txt')).toBe('resume.txt');
    });

    it('should remove path traversal', () => {
      const result = sanitizeFilename('../../../etc/passwd.txt');
      expect(result).not.toContain('..');
      expect(result).not.toContain('/');
    });

    it('should remove special characters', () => {
      const result = sanitizeFilename('resume<script>.txt');
      expect(result).not.toContain('<');
      expect(result).not.toContain('>');
    });

    it('should handle empty filename', () => {
      expect(sanitizeFilename('')).toBe('unnamed.txt');
    });

    it('should ensure .txt extension', () => {
      expect(sanitizeFilename('resume.pdf')).toMatch(/\.txt$/);
    });

    it('should truncate long filenames', () => {
      const longName = 'a'.repeat(200) + '.txt';
      expect(sanitizeFilename(longName).length).toBeLessThanOrEqual(100);
    });

    it('should handle filename with multiple dots', () => {
      const result = sanitizeFilename('my...resume...txt');
      expect(result).not.toContain('..');
    });

    it('should remove leading dots', () => {
      const result = sanitizeFilename('.hidden.txt');
      expect(result).not.toMatch(/^\./);
    });
  });

  describe('validateFileContent middleware', () => {
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;
    let mockNext: NextFunction;

    beforeEach(() => {
      mockRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };
      mockNext = jest.fn();
    });

    it('should call next when no file is present', () => {
      mockReq = {};

      validateFileContent(mockReq as Request, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalled();
      expect(mockRes.status).not.toHaveBeenCalled();
    });

    it('should call next for valid file', () => {
      mockReq = {
        file: {
          buffer: Buffer.from('Valid CV content with experience and skills'),
          originalname: 'resume.txt'
        } as Express.Multer.File,
        ip: '127.0.0.1',
        socket: { remoteAddress: '127.0.0.1' } as any
      };

      validateFileContent(mockReq as Request, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalled();
      expect((mockReq as any).securityValidation.passed).toBe(true);
    });

    it('should reject binary content', () => {
      mockReq = {
        file: {
          buffer: Buffer.from('Hello\x00World'),
          originalname: 'resume.txt'
        } as Express.Multer.File,
        ip: '127.0.0.1',
        socket: { remoteAddress: '127.0.0.1' } as any
      };

      validateFileContent(mockReq as Request, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith(
        expect.objectContaining({ code: 'MALICIOUS_CONTENT' })
      );
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should reject malicious content with XSS', () => {
      mockReq = {
        file: {
          buffer: Buffer.from('<script>alert("xss")</script>'),
          originalname: 'resume.txt'
        } as Express.Multer.File,
        ip: '127.0.0.1',
        socket: { remoteAddress: '127.0.0.1' } as any
      };

      validateFileContent(mockReq as Request, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith(
        expect.objectContaining({ code: 'MALICIOUS_CONTENT' })
      );
    });

    it('should sanitize filename', () => {
      mockReq = {
        file: {
          buffer: Buffer.from('Valid content'),
          originalname: '../../../malicious.txt'
        } as Express.Multer.File,
        ip: '127.0.0.1',
        socket: { remoteAddress: '127.0.0.1' } as any
      };

      validateFileContent(mockReq as Request, mockRes as Response, mockNext);

      expect(mockReq.file?.originalname).not.toContain('..');
      expect(mockReq.file?.originalname).not.toContain('/');
    });

    it('should reject empty files', () => {
      mockReq = {
        file: {
          buffer: Buffer.from(''),
          originalname: 'empty.txt'
        } as Express.Multer.File,
        ip: '127.0.0.1',
        socket: { remoteAddress: '127.0.0.1' } as any
      };

      validateFileContent(mockReq as Request, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith(
        expect.objectContaining({ code: 'MALICIOUS_CONTENT' })
      );
    });
  });
});
