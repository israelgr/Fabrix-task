/**
 * Security Audit Logger
 *
 * Provides structured logging for security-related events.
 * In production, this should integrate with a proper logging service
 * (e.g., Winston, Pino, or external services like DataDog, Splunk).
 */

export interface SecurityEvent {
  type: 'FILE_ACCEPTED' | 'FILE_REJECTED' | 'RATE_LIMITED' | 'VALIDATION_FAILED' | 'AI_SECURITY_CHECK';
  ip: string;
  filename?: string;
  originalFilename?: string;
  reason?: string;
  threats?: string[];
  layer?: string;
  fileSize?: number;
  aiResult?: {
    isCV: boolean;
    suspiciousContent: boolean;
    reason: string;
  };
  metadata?: Record<string, unknown>;
}

interface LogEntry {
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'SECURITY';
  event: SecurityEvent;
}

class SecurityLogger {
  private isDevelopment: boolean;

  constructor() {
    this.isDevelopment = process.env.NODE_ENV !== 'production';
  }

  /**
   * Log a security event
   * In production, this should write to a persistent log store
   */
  logSecurityEvent(event: SecurityEvent): void {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level: this.getLogLevel(event.type),
      event
    };

    // Format for structured logging (JSON for log aggregators)
    const logLine = JSON.stringify(entry);

    // In development, also print human-readable format
    if (this.isDevelopment) {
      this.printDevelopmentLog(entry);
    }

    // Always output structured log for production log aggregation
    if (entry.level === 'ERROR' || entry.level === 'SECURITY') {
      console.error(logLine);
    } else {
      console.log(logLine);
    }
  }

  /**
   * Log rate limiting events
   */
  logRateLimitEvent(ip: string, endpoint: string): void {
    this.logSecurityEvent({
      type: 'RATE_LIMITED',
      ip,
      reason: `Rate limit exceeded for endpoint: ${endpoint}`,
      metadata: { endpoint }
    });
  }

  /**
   * Log AI security validation results
   */
  logAISecurityCheck(
    ip: string,
    filename: string,
    result: { isCV: boolean; suspiciousContent: boolean; reason: string }
  ): void {
    this.logSecurityEvent({
      type: 'AI_SECURITY_CHECK',
      ip,
      filename,
      aiResult: result,
      reason: result.suspiciousContent ? 'AI flagged suspicious content' : 'AI validation passed'
    });
  }

  private getLogLevel(eventType: SecurityEvent['type']): LogEntry['level'] {
    switch (eventType) {
      case 'FILE_REJECTED':
      case 'RATE_LIMITED':
        return 'SECURITY';
      case 'VALIDATION_FAILED':
        return 'WARN';
      case 'FILE_ACCEPTED':
      case 'AI_SECURITY_CHECK':
        return 'INFO';
      default:
        return 'INFO';
    }
  }

  private printDevelopmentLog(entry: LogEntry): void {
    const colors = {
      INFO: '\x1b[32m',     // Green
      WARN: '\x1b[33m',     // Yellow
      ERROR: '\x1b[31m',    // Red
      SECURITY: '\x1b[35m', // Magenta
      RESET: '\x1b[0m'
    };

    const color = colors[entry.level] || colors.RESET;
    const icon = {
      INFO: '✓',
      WARN: '⚠',
      ERROR: '✗',
      SECURITY: '🛡'
    }[entry.level];

    console.log(
      `${color}${icon} [${entry.level}]${colors.RESET} ${entry.timestamp} - ` +
      `${entry.event.type} | IP: ${entry.event.ip}` +
      (entry.event.filename ? ` | File: ${entry.event.filename}` : '') +
      (entry.event.reason ? ` | Reason: ${entry.event.reason}` : '') +
      (entry.event.threats?.length ? ` | Threats: ${entry.event.threats.join(', ')}` : '')
    );
  }

  /**
   * Get security statistics (for monitoring dashboards)
   * In production, this would query a proper metrics store
   */
  getStats(): { message: string } {
    return {
      message: 'Security stats not implemented - integrate with monitoring service'
    };
  }
}

export const securityLogger = new SecurityLogger();
