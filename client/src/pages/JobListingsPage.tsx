import { PageContainer } from '../components/common/PageContainer';
import { ErrorAlert } from '../components/common/ErrorAlert';
import { JobList } from '../components/jobs/JobList';
import { useJobs } from '../hooks/useJobs';

export default function JobListingsPage() {
  const { jobs, isLoading, error, refetch } = useJobs();

  return (
    <PageContainer
      title="Find Your Dream Job"
      subtitle="Discover opportunities that match your skills and aspirations. Apply with AI-powered screening for faster results."
      showHero
    >
      {error && <ErrorAlert message={error} onRetry={refetch} />}
      {!error && <JobList jobs={jobs} isLoading={isLoading} />}
    </PageContainer>
  );
}
