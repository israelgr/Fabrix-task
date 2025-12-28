import { Job, JobListResponse } from '../types/job.types';
import { apiRequest } from './index';

export async function fetchJobs(): Promise<Job[]> {
  const response = await apiRequest<JobListResponse>('/jobs');
  return response.jobs;
}

export async function fetchJobById(id: string): Promise<Job> {
  return apiRequest<Job>(`/jobs/${id}`);
}
