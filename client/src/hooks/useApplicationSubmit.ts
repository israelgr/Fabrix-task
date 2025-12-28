import { useState, useCallback, useRef, useEffect } from 'react';
import type { ApplicationPayload, UploadState } from '../types/application.types';
import { submitApplication, getApplication } from '../api/applications.api';

interface UseApplicationSubmitReturn {
  uploadState: UploadState;
  submit: (payload: ApplicationPayload) => Promise<void>;
  reset: () => void;
}

export function useApplicationSubmit(): UseApplicationSubmitReturn {
  const [uploadState, setUploadState] = useState<UploadState>({ status: 'idle' });
  const pollingRef = useRef<number | null>(null);

  const stopPolling = useCallback(() => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }
  }, []);

  const pollForResult = useCallback((applicationId: string) => {
    pollingRef.current = window.setInterval(async () => {
      try {
        const result = await getApplication(applicationId);

        if (result.status !== 'PENDING') {
          stopPolling();
          setUploadState({ status: 'success', result });
        }
      } catch (err) {
        console.error('Polling error:', err);
      }
    }, 2000); // Poll every 2 seconds
  }, [stopPolling]);

  const submit = useCallback(async (payload: ApplicationPayload) => {
    stopPolling();
    setUploadState({ status: 'uploading', progress: 0 });

    try {
      const result = await submitApplication(payload, (progress) => {
        setUploadState({ status: 'uploading', progress });
      });

      if (result.status === 'PENDING') {
        setUploadState({ status: 'processing' });
        pollForResult(result.id);
      } else {
        setUploadState({ status: 'success', result });
      }
    } catch (err) {
      stopPolling();
      setUploadState({
        status: 'error',
        message: err instanceof Error ? err.message : 'Failed to submit application'
      });
    }
  }, [stopPolling, pollForResult]);

  const reset = useCallback(() => {
    stopPolling();
    setUploadState({ status: 'idle' });
  }, [stopPolling]);

  useEffect(() => {
    return () => stopPolling();
  }, [stopPolling]);

  return { uploadState, submit, reset };
}
