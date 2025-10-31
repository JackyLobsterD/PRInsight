'use client'

import {useEffect, useState} from 'react'
import { Repo, RepoData, PRData, CommentData } from '@/types'

export function useRepoData() {
  const [repoList, setRepoList] = useState<Repo[]>([])
  const [repoInfo, setRepoInfo] = useState<RepoData>({})
  const [errorMessage, setErrorMessage] = useState('')
  const [repoPRInfo, setRepoPRInfo] = useState<PRData[]>([])
  const [prComments, setPrComments] = useState<CommentData[]>([])
  const [selectedPRNumber, setSelectedPRNumber] = useState<number | null>(null)

  const fetchRepoList = async () => {
    try {
      const res = await fetch('/api/repos')
      const data = await res.json()
      setRepoList(data)
    } catch (error) {
      setErrorMessage('Failed to load repository')
    }
  }

  const fetchRepoInfo = async (repoName: string) => {
    if (!repoName) {
      setRepoInfo({})
      return
    }

    try {
      const res = await fetch(`/api/repos/owner/${repoName}`)
      const data = await res.json()
      setRepoInfo(data)
    } catch (error) {
      console.error('Error: ', error)
    }
  }

  const fetchRepoPRInfo = async (repoName: string) => {
    if (!repoName) return
    try {
      const res = await fetch('/api/repos/owner/repo/pulls')
      const data = await res.json()
      setRepoPRInfo(data)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const fetchPRComments = async (repoName: string, prNumber: number) => {
    setSelectedPRNumber(prNumber)
    try {
      const res = await fetch(`/api/repos/owner/repo/issues/${prNumber}/comments`)
      const data = await res.json()
      setPrComments(data)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const closePRComments = () => {
    setSelectedPRNumber(null)
    setPrComments([])
  }

  useEffect(() => {
    fetchRepoList()
  }, [])

  return {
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
    closePRComments
  }
}