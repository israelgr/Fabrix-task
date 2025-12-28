export interface Job {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  location: string;
  department: string;
  createdAt?: string;
}

export interface JobListResponse {
  jobs: Job[];
  total: number;
}
