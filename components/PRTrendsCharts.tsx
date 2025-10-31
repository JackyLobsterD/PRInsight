'use client'

import {useEffect, useState} from 'react'
import {Box, Paper, Typography} from '@mui/material'
import {Line, LineChart, ResponsiveContainer, XAxis, YAxis} from 'recharts'
import {TrendsData} from '@/types'

type Props = {
  repoName: string
}

export default function PRTrendsCharts({repoName}: Props) {
  const [trendsData, setTrendsData] = useState<TrendsData | null>(null)

  useEffect(() => {
    if (!repoName) return
    fetch(`/api/pr-trends?repo=${repoName}`)
      .then(res => res.json())
      .then(setTrendsData)
  }, [repoName])

  if (!trendsData) return <Paper>N/A</Paper>

  return (
    <Box sx={{display: 'flex', gap: 2}}>

      <Paper sx={{flex: 1, p: 2}}>
        <Typography variant="h6" gutterBottom>
          Risk Trends
        </Typography>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={trendsData.trends}>
            <XAxis dataKey="dateDisplay"/>
            <YAxis/>
            <Line type="monotone" dataKey="avgRisk" stroke="red"/>
          </LineChart>
        </ResponsiveContainer>
      </Paper>

      <Paper sx={{flex: 1, p: 2}}>
        <Typography variant="h6" gutterBottom>
          Activity Trends
        </Typography>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={trendsData.trends}>
            <XAxis dataKey="dateDisplay"/>
            <YAxis/>
            <Line type="monotone" dataKey="activity" stroke="lightblue"/>
          </LineChart>
        </ResponsiveContainer>
      </Paper>

    </Box>
  )
}