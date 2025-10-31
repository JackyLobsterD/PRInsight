import { NextResponse } from 'next/server'
import { generateRepoDetail } from '@/scripts/generate-mock-data.mjs'
import type { RepoData } from '@/types'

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
  
  const repoDetail = generateRepoDetail()
  return NextResponse.json(repoDetail)
}