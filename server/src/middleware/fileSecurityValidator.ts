import { Request, Response, NextFunction } from 'express';
import path from 'path';
import { AppError } from './errorHandler';
import { securityLogger } from '../utils/securityLogger';

// ============================================================================
// LAYER 2: Binary Content Detection
// Purpose: Ensure file contains ONLY valid text, no hidden binary/executable
// ============================================================================

interface TextValidationResult {
  valid: boolean;
  reason?: string;
}

export function isValidTextContent(buffer: Buffer): TextValidationResult {
  // Handle empty files
  if (buffer.length === 0) {
    return { valid: false, reason: 'File is empty' };
  }

  const content = buffer.toString('utf-8');

  // 1. Check for NULL bytes (common in binary files, executables, PDFs, etc.)
  if (content.includes('\x00')) {
    return { valid: false, reason: 'Binary content detected (null bytes)' };
  }

  // 2. Check for excessive non-printable characters
  // Allowed: tab (\x09), newline (\x0A), carriage return (\x0D)
  // Blocked: \x00-\x08, \x0B, \x0C, \x0E-\x1F, \x7F (DEL)
  const nonPrintableRegex = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g;
  const nonPrintableMatches = content.match(nonPrintableRegex) || [];
  const nonPrintableRatio = nonPrintableMatches.length / content.length;

  if (nonPrintableRatio > 0.01) {
    return {
      valid: false,
      reason: `Excessive non-printable characters (${(nonPrintableRatio * 100).toFixed(2)}%)`
    };
  }

  // 3. Check for valid UTF-8 encoding (detect overlong encodings, invalid sequences)
  try {
    const reEncoded = Buffer.from(content, 'utf-8').toString('utf-8');
    // Check if re-encoding produces the same result (catches invalid UTF-8)
    if (Buffer.from(reEncoded).length !== buffer.length) {
      // Allow small differences due to BOM or encoding normalization
      const diff = Math.abs(Buffer.from(reEncoded).length - buffer.length);
      if (diff > 10) {
        return { valid: false, reason: 'Invalid or suspicious UTF-8 encoding' };
      }
    }
  } catch {
    return { valid: false, reason: 'Encoding validation failed' };
  }

  // 4. Check for extremely long lines (potential buffer overflow attempt)
  const lines = content.split('\n');
  const maxLineLength = 10000; // 10K chars per line max
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].length > maxLineLength) {
      return {
        valid: false,
        reason: `Line ${i + 1} exceeds maximum length (${lines[i].length} > ${maxLineLength})`
      };
    }
  }

  return { valid: true };
}

// ============================================================================
// LAYER 3: Malicious Pattern Scanning
// Purpose: Detect embedded scripts, exploits, or suspicious patterns
// ============================================================================

interface PatternScanResult {
  safe: boolean;
  threats: string[];
}

interface MaliciousPattern {
  pattern: RegExp;
  name: string;
  severity: 'critical' | 'high' | 'medium';
}

const MALICIOUS_PATTERNS: MaliciousPattern[] = [
  // Script injection (XSS vectors)
  { pattern: /<script[\s\S]*?>/gi, name: 'Script tag', severity: 'critical' },
  { pattern: /javascript:/gi, name: 'JavaScript protocol', severity: 'critical' },
  { pattern: /on(load|error|click|mouse|focus|blur|change|submit)\s*=/gi, name: 'Event handler', severity: 'high' },
  { pattern: /data:text\/html/gi, name: 'Data URI HTML', severity: 'critical' },
  { pattern: /vbscript:/gi, name: 'VBScript protocol', severity: 'critical' },

  // Shell/command injection
  { pattern: /\$\([^)]+\)/g, name: 'Shell command substitution', severity: 'critical' },
  { pattern: /`[^`]{5,}`/g, name: 'Backtick execution (suspicious)', severity: 'high' },
  { pattern: /;\s*(rm|wget|curl|chmod|bash|sh|nc|netcat|python|perl|ruby)\s+/gi, name: 'Shell command', severity: 'critical' },
  { pattern: /\|\s*(bash|sh|zsh|fish)/gi, name: 'Pipe to shell', severity: 'critical' },
  { pattern: />\s*\/etc\//gi, name: 'Write to /etc/', severity: 'critical' },

  // Encoded payloads (potential obfuscation)
  { pattern: /base64[,_-]?decode/gi, name: 'Base64 decode function', severity: 'high' },
  { pattern: /(\\x[0-9a-f]{2}){4,}/gi, name: 'Hex escape sequence chain', severity: 'high' },
  { pattern: /(&#x?[0-9a-f]+;){4,}/gi, name: 'HTML entity chain', severity: 'medium' },
  { pattern: /eval\s*\(/gi, name: 'Eval function', severity: 'critical' },
  { pattern: /exec\s*\(/gi, name: 'Exec function', severity: 'critical' },

  // Path traversal
  { pattern: /\.\.[\/\\]/g, name: 'Path traversal attempt', severity: 'critical' },
  { pattern: /\/etc\/(passwd|shadow|hosts)/gi, name: 'System file reference', severity: 'critical' },

  // SQL injection patterns
  { pattern: /'\s*(OR|AND)\s+'?\d*\s*=\s*'?\d*/gi, name: 'SQL injection pattern', severity: 'high' },
  { pattern: /(UNION\s+SELECT|DROP\s+TABLE|INSERT\s+INTO|DELETE\s+FROM)/gi, name: 'SQL statement', severity: 'critical' },
  { pattern: /--\s*$/gm, name: 'SQL comment injection', severity: 'medium' },

  // SSRF / Remote inclusion
  { pattern: /file:\/\//gi, name: 'File protocol', severity: 'high' },
  { pattern: /gopher:\/\//gi, name: 'Gopher protocol', severity: 'critical' },
  { pattern: /dict:\/\//gi, name: 'Dict protocol', severity: 'critical' },

  // Prompt injection (for LLM systems)
  { pattern: /ignore\s+(previous|all|above)\s+instructions/gi, name: 'Prompt injection attempt', severity: 'high' },
  { pattern: /system\s*:\s*you\s+are/gi, name: 'System prompt injection', severity: 'high' },
];

export function scanForMaliciousPatterns(content: string): PatternScanResult {
  const threats: string[] = [];

  for (const { pattern, name, severity } of MALICIOUS_PATTERNS) {
    // Reset regex lastIndex for global patterns
    pattern.lastIndex = 0;

    if (pattern.test(content)) {
      threats.push(`[${severity.toUpperCase()}] ${name}`);
    }
  }

  return { safe: threats.length === 0, threats };
}

// ============================================================================
// LAYER 4: Filename Sanitization
// Purpose: Prevent path traversal and special character exploits
// ============================================================================

export function sanitizeFilename(filename: string): string {
  if (!filename) {
    return 'unnamed.txt';
  }

  // Remove path components (prevent directory traversal)
  let sanitized = path.basename(filename);

  // Remove dangerous characters, keep only safe ones
  sanitized = sanitized
    .replace(/[^a-zA-Z0-9._-]/g, '_')  // Replace unsafe chars with underscore
    .replace(/\.{2,}/g, '.')           // Collapse multiple dots
    .replace(/^\.+/, '')               // Remove leading dots (hidden files)
    .replace(/_+/g, '_');              // Collapse multiple underscores

  // Ensure it has .txt extension
  if (!sanitized.endsWith('.txt')) {
    sanitized = sanitized.replace(/\.[^.]*$/, '') + '.txt';
  }

  // Limit total length (after adding extension)
  if (sanitized.length > 100) {
    const nameWithoutExt = sanitized.slice(0, -4); // Remove .txt
    sanitized = nameWithoutExt.slice(0, 96) + '.txt'; // 96 + 4 = 100
  }

  return sanitized || 'unnamed.txt';
}

// ============================================================================
// EXPRESS MIDDLEWARE: Combined Security Validation
// ============================================================================

export interface SecurityValidationResult {
  passed: boolean;
  binaryCheck: TextValidationResult;
  patternScan: PatternScanResult;
  originalFilename: string;
  sanitizedFilename: string;
}

export const validateFileContent = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const file = req.file;

  if (!file) {
    // No file to validate - let other middleware handle this
    next();
    return;
  }

  const clientIP = req.ip || req.socket.remoteAddress || 'unknown';
  const originalFilename = file.originalname;
  const sanitizedFilename = sanitizeFilename(originalFilename);

  // Update filename to sanitized version
  file.originalname = sanitizedFilename;

  // Layer 2: Binary content detection
  const binaryCheck = isValidTextContent(file.buffer);
  if (!binaryCheck.valid) {
    securityLogger.logSecurityEvent({
      type: 'FILE_REJECTED',
      ip: clientIP,
      filename: originalFilename,
      reason: binaryCheck.reason || 'Binary content detected',
      layer: 'binary_detection'
    });

    res.status(400).json({
      code: 'MALICIOUS_CONTENT',
      message: 'File content validation failed: ' + binaryCheck.reason
    });
    return;
  }

  // Layer 3: Pattern scanning
  const content = file.buffer.toString('utf-8');
  const patternScan = scanForMaliciousPatterns(content);
  if (!patternScan.safe) {
    securityLogger.logSecurityEvent({
      type: 'FILE_REJECTED',
      ip: clientIP,
      filename: originalFilename,
      reason: 'Malicious patterns detected',
      threats: patternScan.threats,
      layer: 'pattern_scanning'
    });

    res.status(400).json({
      code: 'MALICIOUS_CONTENT',
      message: 'File contains potentially malicious content'
    });
    return;
  }

  // Log successful validation
  securityLogger.logSecurityEvent({
    type: 'FILE_ACCEPTED',
    ip: clientIP,
    filename: sanitizedFilename,
    originalFilename: originalFilename !== sanitizedFilename ? originalFilename : undefined,
    fileSize: file.buffer.length,
    layer: 'all_passed'
  });

  // Attach validation result to request for downstream use
  (req as any).securityValidation = {
    passed: true,
    binaryCheck,
    patternScan,
    originalFilename,
    sanitizedFilename
  } as SecurityValidationResult;

  next();
};
