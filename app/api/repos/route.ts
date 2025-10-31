import { NextResponse } from 'next/server'
import { generateRepos } from '@/scripts/generate-mock-data.mjs'

export async function GET() {
  const repos = generateRepos()
  return NextResponse.json(repos)
}