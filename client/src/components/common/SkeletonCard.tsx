import { Card, CardContent, Skeleton, Box } from '@mui/material';

export function SkeletonCard() {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        '&:hover': {
          transform: 'none',
          boxShadow: 'inherit',
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1, p: 4 }}>
        {/* Icon and title row */}
        <Box display="flex" alignItems="center" gap={2} mb={2.5}>
          <Skeleton
            variant="rounded"
            width={56}
            height={56}
            animation="wave"
            sx={{ borderRadius: 3, flexShrink: 0 }}
          />
          <Box flex={1}>
            <Skeleton
              variant="text"
              width="90%"
              height={32}
              animation="wave"
            />
            <Skeleton
              variant="text"
              width="60%"
              height={28}
              animation="wave"
            />
          </Box>
        </Box>

        {/* Description lines */}
        <Skeleton
          variant="text"
          width="100%"
          height={22}
          animation="wave"
        />
        <Skeleton
          variant="text"
          width="95%"
          height={22}
          animation="wave"
        />
        <Skeleton
          variant="text"
          width="85%"
          height={22}
          animation="wave"
        />
        <Skeleton
          variant="text"
          width="70%"
          height={22}
          sx={{ mb: 3 }}
          animation="wave"
        />

        {/* Chips row */}
        <Box display="flex" gap={1} mb={2.5}>
          <Skeleton
            variant="rounded"
            width={110}
            height={30}
            animation="wave"
          />
          <Skeleton
            variant="rounded"
            width={90}
            height={30}
            animation="wave"
          />
          <Skeleton
            variant="rounded"
            width={100}
            height={30}
            animation="wave"
          />
          <Skeleton
            variant="rounded"
            width={70}
            height={30}
            animation="wave"
          />
        </Box>

        {/* View details link */}
        <Skeleton
          variant="text"
          width={120}
          height={24}
          animation="wave"
        />
      </CardContent>
    </Card>
  );
}

export function SkeletonJobDetails() {
  return (
    <Box>
      <Skeleton
        variant="text"
        width="60%"
        height={48}
        sx={{ mb: 2 }}
        animation="wave"
      />
      <Skeleton variant="text" width="100%" height={24} animation="wave" />
      <Skeleton variant="text" width="95%" height={24} animation="wave" />
      <Skeleton variant="text" width="85%" height={24} sx={{ mb: 4 }} animation="wave" />

      <Skeleton variant="text" width="30%" height={32} sx={{ mb: 2 }} animation="wave" />

      {[1, 2, 3, 4].map((i) => (
        <Box key={i} display="flex" alignItems="center" gap={2} mb={1.5}>
          <Skeleton variant="circular" width={24} height={24} animation="wave" />
          <Skeleton variant="text" width="70%" height={24} animation="wave" />
        </Box>
      ))}
    </Box>
  );
}

export function SkeletonForm() {
  return (
    <Box sx={{ p: 3 }}>
      <Skeleton variant="text" width="50%" height={32} sx={{ mb: 1 }} animation="wave" />
      <Skeleton variant="text" width="80%" height={20} sx={{ mb: 3 }} animation="wave" />
      <Skeleton variant="rounded" width="100%" height={56} sx={{ mb: 3 }} animation="wave" />
      <Skeleton variant="rounded" width="100%" height={120} sx={{ mb: 3 }} animation="wave" />
      <Skeleton variant="rounded" width="100%" height={48} animation="wave" />
    </Box>
  );
}
