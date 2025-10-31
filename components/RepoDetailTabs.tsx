'use client'

import React, {useState} from 'react'
import {Box, Paper, Tab, Tabs, Typography} from '@mui/material'
import RepoInfo from './RepoInfo'
import RiskScore from './RiskScore'
import RepoPRList from './RepoPRList'
import PRComments from './PRComments'
import PRTrendsCharts from './PRTrendsCharts'
import PRFiles from './PRFiles'
import {CommentData, PRData, RepoData, RiskScoreData, Repo} from '@/types'

type RepoDetailTabsProps = {
  repoInfo: RepoData;
  riskData: RiskScoreData | null;
  repoPRInfo: PRData[];
  onPRClick: (prNumber: number) => void;
  prComments: CommentData[];
  selectedPRNumber: number | null;
  selectedRepo: string;
  repoList: Repo[];
}

export default function RepoDetailTabs({
                                         repoInfo,
                                         riskData,
                                         repoPRInfo,
                                         onPRClick,
                                         prComments,
                                         selectedPRNumber,
                                         selectedRepo,
                                         repoList,
                                       }: RepoDetailTabsProps) {
  const [activeTab, setActiveTab] = useState(0)


  if (!selectedRepo) {
    return (
      <Paper sx={{height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Box sx={{textAlign: 'center'}}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            Select a Repository
          </Typography>
        </Box>
      </Paper>
    )
  }

  return (
    <Paper sx={{height: '100%', display: 'flex', flexDirection: 'column'}}>
      <Box sx={{borderBottom: 1, borderColor: 'divider'}}>
        <Tabs
          value={activeTab}
          onChange={(event, newValue: number) => {
            setActiveTab(newValue)
          }}
          variant="scrollable"
        >
          <Tab label="Overview"/>
          <Tab label="Pull Requests"/>
        </Tabs>
      </Box>

      <Box sx={{flex: 1, overflow: 'auto'}}>
        {activeTab === 0 && (
          <Box sx={{display: 'flex', gap: 2, mt: 2}}>
            <RiskScore
              riskData={riskData}
              selectedRepo={repoList.find(r => r.name === selectedRepo)}
            />
            <RepoInfo
              repoInfo={repoInfo}
            />
          </Box>
        )}

        {activeTab === 1 && (
          <Box>
            <PRTrendsCharts
              repoName={selectedRepo}
            />

            <Box sx={{display: 'flex', gap: 2, mt: 2}}>
              <Box sx={{flex: 1}}>
                <RepoPRList
                  prList={repoPRInfo}
                  onPRClick={(prNumber: number) => {
                    onPRClick(prNumber)
                  }}
                />
              </Box>

              {selectedPRNumber && (
                <Box sx={{flex: 1, display: 'flex', flexDirection: 'column', gap: 2}}>
                  <PRFiles
                    prNumber={selectedPRNumber}
                  />
                  <PRComments
                    comments={prComments}
                  />
                </Box>
              )}
            </Box>
          </Box>
        )}
      </Box>
    </Paper>
  )
}