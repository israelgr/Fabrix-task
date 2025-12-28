export function validateEmail(email: string): string | null {
  if (!email) return 'Email is required';

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return 'Invalid email format';

  return null;
}

export function validateCVFile(file: File | null): string | null {
  if (!file) return 'CV file is required';
  if (!file.name.endsWith('.txt')) return 'Only .txt files are allowed';
  if (file.size > 1024 * 1024) return 'File size must be under 1MB';
  if (file.size === 0) return 'File cannot be empty';

  return null;
}
