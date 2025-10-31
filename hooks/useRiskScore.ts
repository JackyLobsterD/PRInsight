'use client'

import { useState } from 'react'

type RiskDetail = {
  category: string;
  risk: string;
  message: string;
}

type RiskScoreData = {
  risk_score: number;
  assessment_date: string;
  details: RiskDetail[];
  recommendations: string[];
}

export function useRiskScore() {
  const [riskData, setRiskData] = useState<RiskScoreData | null>(null)

  const fetchRiskScore = async (repoName: string) => {

    try {
      const response = await fetch(`/api/risk-score?repo=${repoName}`)
      const data = await response.json()
      setRiskData(data)
    } catch (error) {
      console.error('Error:', error)
    }
  }


  return {
    riskData,
    fetchRiskScore,
  }
}