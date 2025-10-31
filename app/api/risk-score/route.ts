import { NextResponse } from 'next/server'
import { generateRiskScore, generateRepos } from '@/scripts/generate-mock-data.mjs'
import type { RiskScoreData } from '@/types'

export async function GET(request: Request): Promise<NextResponse<RiskScoreData>> {
  const { searchParams } = new URL(request.url)
  const repoName = searchParams.get('repo')
  
  if (!repoName) {
    const riskData = generateRiskScore()
    return NextResponse.json(riskData)
  }
  
  const repos = generateRepos()
  const repo = repos.find(r => r.name === repoName)
  const repoRiskScore = repo?.risk_score || 50
  
  const riskData = generateRiskScore(repoRiskScore)
  return NextResponse.json(riskData)
}