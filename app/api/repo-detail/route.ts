import { NextResponse } from 'next/server'
import { generateRepoDetail } from '@/scripts/generate-mock-data.mjs'
import type { RepoData } from '@/types'

export async function GET(): Promise<NextResponse<RepoData>> {
  const repoDetail = generateRepoDetail()
  return NextResponse.json(repoDetail)
}