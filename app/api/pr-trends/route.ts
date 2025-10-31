import { NextResponse } from 'next/server'
import { generateTrends } from '@/scripts/generate-mock-data.mjs'

export async function GET() {
  const trendsData = generateTrends()
  return NextResponse.json(trendsData)
}