import { useParams, useNavigate } from 'react-router-dom';
import { Box, Grid, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { PageContainer } from '../components/common/PageContainer';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorAlert } from '../components/common/ErrorAlert';
import { JobDetails } from '../components/jobs/JobDetails';
import { ApplicationForm } from '../components/application/ApplicationForm';
import { ApplicationStatus } from '../components/application/ApplicationStatus';
import { RecommendationResult } from '../components/application/RecommendationResult';
import { useJobDetails } from '../hooks/useJobDetails';
import { useApplicationSubmit } from '../hooks/useApplicationSubmit';

export default function JobDetailsPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const { job, isLoading, error, refetch } = useJobDetails(jobId || '');
  const { uploadState, submit, reset } = useApplicationSubmit();

  const isSubmitting = uploadState.status === 'uploading' || uploadState.status === 'processing';
  const hasResult = uploadState.status === 'success';

  return (
    <PageContainer>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/jobs')}
        sx={{ mb: 3 }}
      >
        Back to Jobs
      </Button>

      {isLoading && <LoadingSpinner message="Loading job details..." />}
      {error && <ErrorAlert message={error} onRetry={refetch} />}

      {job && (
        <Grid container spacing={4}>
          <Grid item xs={12} md={7}>
            <JobDetails job={job} />
          </Grid>
          <Grid item xs={12} md={5}>
            {hasResult ? (
              <RecommendationResult
                result={uploadState.result}
                onReset={reset}
              />
            ) : (
              <Box>
                <ApplicationForm
                  jobId={job.id}
                  onSubmit={submit}
                  isSubmitting={isSubmitting}
                  disabled={hasResult}
                />
                <ApplicationStatus state={uploadState} onDismiss={reset} />
              </Box>
            )}
          </Grid>
        </Grid>
      )}
    </PageContainer>
  );
}
