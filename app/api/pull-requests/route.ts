import { NextResponse } from 'next/server'
import { generatePRs } from '@/scripts/generate-mock-data.mjs'
import type { PRData } from '@/types'

export async function GET(): Promise<NextResponse<PRData[]>> {
  const prs = generatePRs()
  return NextResponse.json(prs)
}