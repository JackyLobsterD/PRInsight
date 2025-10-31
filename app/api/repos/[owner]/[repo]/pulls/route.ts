import { NextResponse } from 'next/server'
import { generatePRs } from '@/scripts/generate-mock-data.mjs'

export async function GET(
  request: Request,
  { params }: { params: { owner: string; repo: string } }
) {
  const { owner, repo } = params
  
  if (!owner || !repo) {
    return NextResponse.json(
      { message: 'missing parameters' },
      { status: 400 }
    )
  }
  
  const prs = generatePRs()
  return NextResponse.json(prs)
}