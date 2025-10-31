'use client'

import { Typography, List, ListItem, Box, Chip } from '@mui/material'
import { StateChipColor, PRData } from '@/types'
import { getRiskLevel, getRiskColorStyle } from '@/utils/risk'
import Card from './Card'

type Props = {
  prList: PRData[]
  onPRClick: (prNumber: number) => void
}

export default function RepoPRList({ prList, onPRClick }: Props) {
  if (!prList.length) return <Card>N/A</Card>

  const getStateColor = (state: string) => {
    if (state === 'open') return { bgcolor: 'lightblue', color: 'black' }
    if (state === 'merged') return { bgcolor: 'lightgreen', color: 'black' }
    return { bgcolor: 'gray', color: 'black' }
  }

  return (
    <Card>
      <Typography variant="h6" gutterBottom>
        Pull Requests ({prList.length})
      </Typography>
      
      <List sx={{ p: 0 }}>
        {prList.slice(0, 10).map(pr => (
          <ListItem 
            key={pr.id}
            onClick={() => onPRClick(pr.number)}
            sx={{ 
              borderRadius: 1, 
              mb: 1,
              cursor: 'pointer',
              '&:hover': { bgcolor: 'action.hover' }
            }}
          >
            <Box sx={{ width: '100%' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Chip 
                  label={pr.state} 
                  size="small" 
                  sx={getStateColor(pr.state)}
                />
                {pr.risk_score && (
                  <Chip 
                    label={pr.risk_score} 
                    size="small" 
                    sx={getRiskColorStyle(getRiskLevel(pr.risk_score))}
                  />
                )}
              </Box>
              <Typography variant="body1">#{pr.number} {pr.title}</Typography>
              <Typography variant="body2" color="text.secondary">
                by {pr.user} - {pr.created_at}
              </Typography>
            </Box>
          </ListItem>
        ))}
      </List>
    </Card>
  )
}