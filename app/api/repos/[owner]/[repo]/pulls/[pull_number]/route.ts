import { NextResponse } from 'next/server'
import { generatePRs } from '@/scripts/generate-mock-data.mjs'

export async function GET(
  request: Request,
  { params }: { params: { owner: string; repo: string; pull_number: string } }
) {
  const { owner, repo, pull_number } = params
  
  if (!owner || !repo || !pull_number) {
    return NextResponse.json(
      { message: 'missing parameters' },
      { status: 400 }
    )
  }
  const prs = generatePRs()
  return NextResponse.json(prs[0])
}