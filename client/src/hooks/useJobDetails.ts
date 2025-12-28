import { useState, useEffect, useCallback } from 'react';
import { Job } from '../types/job.types';
import { fetchJobById } from '../api/jobs.api';

interface UseJobDetailsReturn {
  job: Job | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useJobDetails(jobId: string): UseJobDetailsReturn {
  const [job, setJob] = useState<Job | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadJob = useCallback(async () => {
    if (!jobId) return;

    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchJobById(jobId);
      setJob(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load job details');
    } finally {
      setIsLoading(false);
    }
  }, [jobId]);

  useEffect(() => {
    loadJob();
  }, [loadJob]);

  return { job, isLoading, error, refetch: loadJob };
}
