'use client'

import {useEffect, useState} from 'react'
import {Box, Chip, List, ListItem, Paper, Typography} from '@mui/material'
import {PRFileData} from '@/types'

type Props = {
  prNumber: number | null
}

export default function PRFiles({prNumber}: Props) {
  const [files, setFiles] = useState<PRFileData[]>([])

  useEffect(() => {
    if (!prNumber) return

    fetch(`/api/repos/owner/repo/pulls/${prNumber}/files`)
      .then(res => res.json())
      .then(setFiles)
  }, [prNumber])

  if (!prNumber) return null;
  if (!files.length) return <Paper>N/A</Paper>

  const getStatusColorStyle = (status: string) => {
    if (status === 'added') return { bgcolor: 'darkgreen', color: 'black' }
    if (status === 'removed') return { bgcolor: 'darkred', color: 'black' }
    if (status === 'modified') return { bgcolor: 'gray', color: 'black' }
    return { bgcolor: 'gray', color: 'black' }
  }

  return (
    <Paper>
      <Typography>
        Files Changed ({files.length})
      </Typography>

      <List sx={{p: 0}}>
        {files.map(file => (
          <ListItem key={file.sha} sx={{flexDirection: 'column', alignItems: 'flex-start'}}>
            <Box sx={{display: 'flex', justifyContent: 'space-between', width: '100%'}}>
              <Chip
                label={file.status}
                size="small"
                sx={getStatusColorStyle(file.status)}
              />
              <Box>
                <Chip label={`+${file.additions}`} size="small" sx={{ bgcolor: 'darkgreen', color: 'black' }}/>
                &nbsp;
                <Chip label={`-${file.deletions}`} size="small" sx={{ bgcolor: 'darkred', color: 'black' }}/>
              </Box>
            </Box>
            <Typography variant="body2">{file.filename}</Typography>
          </ListItem>
        ))}
      </List>
    </Paper>
  )
}