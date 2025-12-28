export type RecommendationStatus = 'RECOMMENDED' | 'NOT_RECOMMENDED' | 'PENDING' | 'ERROR';

export interface AIRecommendation {
  status: RecommendationStatus;
  explanation: string;
  analyzedAt: string;
}

export interface ApplicationPayload {
  jobId: string;
  email: string;
  cvFile: File;
}

export interface ApplicationResult {
  id: string;
  jobId: string;
  email: string;
  status: RecommendationStatus;
  recommendation: AIRecommendation | null;
  createdAt: string;
}

export type UploadState =
  | { status: 'idle' }
  | { status: 'uploading'; progress: number }
  | { status: 'processing' }
  | { status: 'success'; result: ApplicationResult }
  | { status: 'error'; message: string };
