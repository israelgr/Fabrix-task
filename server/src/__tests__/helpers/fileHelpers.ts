export interface MockFile {
  buffer: Buffer;
  originalname: string;
  mimetype: string;
  size: number;
}

export const createMockCVFile = (
  content: string = 'John Doe\nExperience: 5 years\nSkills: Node.js, TypeScript',
  filename: string = 'resume.txt'
): MockFile => ({
  buffer: Buffer.from(content),
  originalname: filename,
  mimetype: 'text/plain',
  size: Buffer.from(content).length
});

export const createMaliciousFile = (type: 'xss' | 'sql' | 'shell' | 'binary'): MockFile => {
  const maliciousContent: Record<string, string> = {
    xss: '<script>alert("xss")</script>',
    sql: "'; DROP TABLE users; --",
    shell: '$(rm -rf /)',
    binary: '\x00\x01\x02\x03\x04'
  };

  return createMockCVFile(maliciousContent[type], 'malicious.txt');
};

export const createEmptyFile = (): MockFile => createMockCVFile('', 'empty.txt');

export const createLargeFile = (sizeInMB: number = 2): MockFile => {
  const content = 'a'.repeat(sizeInMB * 1024 * 1024);
  return createMockCVFile(content, 'large.txt');
};
