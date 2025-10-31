'use client'

import {useEffect, useState} from "react"
import {Box, Typography} from '@mui/material'
import {GitHub} from '@mui/icons-material'
import RepoListSidebar from '@/components/RepoListSidebar'
import RepoDetailTabs from '@/components/RepoDetailTabs'
import ErrorAlert from '@/components/ErrorAlert'
import {useRepoData} from '@/hooks/useRepoData'
import {useRiskScore} from '@/hooks/useRiskScore'

export default function MainPage() {
  const [selectedRepo, setSelectedRepo] = useState('')

  const {
    repoList,
    repoInfo,
    repoPRInfo,
    prComments,
    selectedPRNumber,
    errorMessage,
    setErrorMessage,
    fetchRepoInfo,
    fetchRepoPRInfo,
    fetchPRComments,
  } = useRepoData()

  const {
    riskData,
    fetchRiskScore,
  } = useRiskScore()

  useEffect(() => {
    fetchRepoInfo(selectedRepo)
    fetchRepoPRInfo(selectedRepo)
    fetchRiskScore(selectedRepo)
  }, [selectedRepo])


  const handlePRClick = (prNumber: number) => {
    if (selectedRepo) {
      fetchPRComments(selectedRepo, prNumber)
    }
  }

  return (
    <Box sx={{py: 2, height: '100vh', width: '85%', margin: '0 auto'}}>
      <Box sx={{textAlign: 'center', mb: 3}}>
        <GitHub sx={{fontSize: 48, mb: 1}}/>
        <Typography variant="h4" component="h1" gutterBottom>
          PR Security Bot
        </Typography>
      </Box>

      <Box sx={{display: 'flex', height: '1000px', gap: 2}}>
        <Box sx={{width: '300px', flexShrink: 0}}>
          <RepoListSidebar
            repoList={repoList}
            selectedRepo={selectedRepo}
            onRepoSelect={(repoName) => {
              setSelectedRepo(repoName)
            }}
          />
        </Box>

        <Box sx={{flex: 1, minWidth: 0}}>
          <RepoDetailTabs
            repoInfo={repoInfo}
            riskData={riskData}
            repoPRInfo={repoPRInfo}
            onPRClick={handlePRClick}
            prComments={prComments}
            selectedPRNumber={selectedPRNumber}
            selectedRepo={selectedRepo}
            repoList={repoList}
          />
        </Box>
      </Box>

      <ErrorAlert
        errorMessage={errorMessage}
        onClose={() => setErrorMessage('')}
      />
    </Box>
  )
}
