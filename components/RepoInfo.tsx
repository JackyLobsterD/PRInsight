'use client'

import { Paper, Typography, Box } from '@mui/material'
import { RepoData } from '@/types'

type Props = {
  repoInfo: RepoData,
}

export default function RepoInfo({ repoInfo }: Props) {
  if (!repoInfo?.name) return <Paper>N/A</Paper>

  return (
    <Paper>
      <Typography  variant="h5"gutterBottom><strong>Repo Name:</strong> {repoInfo.name}</Typography>
      
      {repoInfo.description && (
        <Typography variant="body1" color="text.secondary">
          {repoInfo.description}
        </Typography>
      )}
      
      <Box sx={{ display: 'flex', gap: 4, mt: 2 }}>
        <Box>
          <Typography variant="body2" color="text.secondary">Language</Typography>
          <Typography variant="body1">{repoInfo.language || 'N/A'}</Typography>
        </Box>
        {repoInfo.updated_at && (
          <Box>
            <Typography variant="body2" color="text.secondary">Updated</Typography>
            <Typography variant="body1">
              {repoInfo.updated_at}
            </Typography>
          </Box>
        )}
      </Box>
    </Paper>
  )
}