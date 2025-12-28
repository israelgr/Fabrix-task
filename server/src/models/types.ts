export interface Job {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  location: string;
  department: string;
  createdAt: string;
}

export enum RecommendationStatus {
  RECOMMENDED = 'RECOMMENDED',
  NOT_RECOMMENDED = 'NOT_RECOMMENDED',
  PENDING = 'PENDING',
  ERROR = 'ERROR'
}

export interface AIRecommendation {
  status: RecommendationStatus;
  explanation: string;
  analyzedAt: string;
}

export interface Application {
  id: string;
  jobId: string;
  email: string;
  cvContent: string;
  cvFileName: string;
  recommendation: AIRecommendation | null;
  createdAt: string;
  updatedAt: string;
}

export interface JobListResponse {
  jobs: Job[];
  total: number;
}

export interface ApplicationResponse {
  id: string;
  jobId: string;
  email: string;
  status: RecommendationStatus;
  recommendation: AIRecommendation | null;
  createdAt: string;
}

export interface StorageData {
  jobs: Job[];
  applications: Application[];
}

export interface ApiError {
  code: string;
  message: string;
  details?: unknown;
}
