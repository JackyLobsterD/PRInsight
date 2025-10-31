import { NextResponse } from 'next/server'
import { generateRepos } from '@/scripts/generate-mock-data.mjs'
import type { Repo } from '@/types'

export async function GET(): Promise<NextResponse<Repo[]>> {
  const repos = generateRepos()
  return NextResponse.json(repos)
}