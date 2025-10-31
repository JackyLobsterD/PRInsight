'use client'

import { Paper, Typography, List, ListItem, Box, Chip } from '@mui/material'
import { Repo } from '@/types'
import { getRiskLevel, getRiskColorStyle } from '@/utils/risk'

type Props = {
  repoList: Repo[]
  selectedRepo: string
  onRepoSelect: (name: string) => void
}

export default function RepoListSidebar({ repoList, selectedRepo, onRepoSelect }: Props) {

  return (
    <Paper sx={{ height: '100%', p: 2 }}>
      <Typography variant="h6" gutterBottom>
        Repositories ({repoList.length})
      </Typography>
      
      <List sx={{ p: 0 }}>
        {repoList.map(repo => (
          <ListItem 
            key={repo.id}
            onClick={() => onRepoSelect(repo.name)}
            sx={{ 
              bgcolor: selectedRepo === repo.name ? 'primary.main' : 'transparent',
              cursor: 'pointer',
              '&:hover': { bgcolor: 'action.hover' }
            }}
          >
            <Box sx={{ width: '100%' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="subtitle2">{repo.name}</Typography>
                <Chip 
                  label={repo.risk_score}
                  size="small"
                  sx={getRiskColorStyle(getRiskLevel(repo.risk_score))}
                />
              </Box>
              <Typography variant="body2" color="text.secondary">
                {repo.recent_pr_count} PRs language: {repo.language || 'Unknown'}
              </Typography>
            </Box>
          </ListItem>
        ))}
      </List>
    </Paper>
  )
}