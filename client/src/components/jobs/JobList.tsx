import { Grid, Typography, Box } from '@mui/material';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import { Job } from '../../types/job.types';
import { JobCard } from './JobCard';
import { SkeletonCard } from '../common/SkeletonCard';

interface JobListProps {
  jobs: Job[];
  isLoading?: boolean;
}

export function JobList({ jobs, isLoading }: JobListProps) {
  if (isLoading) {
    return (
      <Grid container spacing={3} alignItems="stretch">
        {[1, 2, 3, 4].map((i) => (
          <Grid item xs={12} sm={6} md={6} key={i}>
            <SkeletonCard />
          </Grid>
        ))}
      </Grid>
    );
  }

  if (jobs.length === 0) {
    return (
      <Box
        textAlign="center"
        py={10}
        sx={{
          animation: 'fadeIn 0.5s ease-out',
          '@keyframes fadeIn': {
            from: { opacity: 0 },
            to: { opacity: 1 },
          },
        }}
      >
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            backgroundColor: 'grey.100',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 3,
          }}
        >
          <SearchOffIcon sx={{ fontSize: 40, color: 'grey.400' }} />
        </Box>
        <Typography variant="h6" color="text.primary" fontWeight={600} gutterBottom>
          No jobs available
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Check back later for new opportunities
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3} alignItems="stretch">
      {jobs.map((job, index) => (
        <Grid item xs={12} sm={6} md={6} key={job.id}>
          <JobCard job={job} index={index} />
        </Grid>
      ))}
    </Grid>
  );
}
