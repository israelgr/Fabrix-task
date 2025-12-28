import { ApplicationPayload, ApplicationResult } from '../types/application.types';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export async function submitApplication(
  payload: ApplicationPayload,
  onProgress?: (progress: number) => void
): Promise<ApplicationResult> {
  const formData = new FormData();
  formData.append('email', payload.email);
  formData.append('cv', payload.cvFile);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    xhr.upload.addEventListener('progress', (event) => {
      if (event.lengthComputable && onProgress) {
        const progress = Math.round((event.loaded / event.total) * 100);
        onProgress(progress);
      }
    });

    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          resolve(JSON.parse(xhr.responseText));
        } catch {
          reject(new Error('Invalid response from server'));
        }
      } else {
        try {
          const error = JSON.parse(xhr.responseText);
          reject(new Error(error.message || 'Upload failed'));
        } catch {
          reject(new Error('Upload failed'));
        }
      }
    });

    xhr.addEventListener('error', () => reject(new Error('Network error')));
    xhr.addEventListener('abort', () => reject(new Error('Upload cancelled')));

    xhr.open('POST', `${API_BASE_URL}/jobs/${payload.jobId}/apply`);
    xhr.send(formData);
  });
}

export async function getApplication(id: string): Promise<ApplicationResult> {
  const response = await fetch(`${API_BASE_URL}/applications/${id}`);

  if (!response.ok) {
    throw new Error('Failed to get application status');
  }

  return response.json();
}
