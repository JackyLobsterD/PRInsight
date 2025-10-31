'use client'

import {Box, Chip, List, ListItem, Typography} from '@mui/material'
import {RiskScoreData, Repo} from '@/types'
import {getRiskLevel, getRiskColorStyle} from '@/utils/risk'
import Card from './Card'

type Props = {
  riskData: RiskScoreData | null
  selectedRepo?: Repo
}

export default function RiskScore({riskData, selectedRepo}: Props) {
  if (!riskData) return <Card>N/A</Card>

  const actualRiskScore = selectedRepo?.risk_score || riskData.risk_score
  const riskLevel = getRiskLevel(actualRiskScore)

  return (
    <Card>
      <Box sx={{display: 'flex', alignItems: 'center', gap: 2, mb: 3}}>
        <Typography variant="h3">
          Risk Score: {actualRiskScore}
        </Typography>
        <Chip
          label={riskLevel.toUpperCase()}
          sx={getRiskColorStyle(riskLevel)}
        />
      </Box>

      {riskData.details?.length > 0 && (
        <Box sx={{mb: 3}}>
          <Typography variant="subtitle2" gutterBottom><strong> Risk Factors:</strong></Typography>
          <List sx={{p: 0}}>
            {riskData.details.map((detail, i) => (
              <ListItem key={i} sx={{p: 1}}>
                <Typography variant="body2">{detail.message}</Typography>
              </ListItem>
            ))}
          </List>
        </Box>
      )}

      {riskData.recommendations?.length > 0 && (
        <Box>
          <Typography variant="subtitle2" gutterBottom><strong>Recommendations:</strong></Typography>
          <List sx={{p: 0}}>
            {riskData.recommendations.map((rec, i) => (
              <ListItem key={i} sx={{p: 1}}>
                <Typography variant="body2">{rec}</Typography>
              </ListItem>
            ))}
          </List>
        </Box>
      )}
    </Card>
  )
}