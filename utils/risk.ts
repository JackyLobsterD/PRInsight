import { HIGH, MEDIUM } from '@/constants'

export const getRiskLevel = (score: number) => {
  if (score >= HIGH) return 'high'
  if (score >= MEDIUM) return 'medium'
  return 'low'
}

export const getRiskColor = (level: string) => {
  if (level === 'high') return 'error'
  if (level === 'medium') return 'warning'
  return 'success'
}

export const getRiskColorStyle = (level: string) => {
  if (level === 'high') return { bgcolor: 'red', color: 'white' }
  if (level === 'medium') return { bgcolor: 'orange', color: 'white' }
  return { bgcolor: 'green', color: 'white' }
}