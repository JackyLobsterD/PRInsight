import { NextResponse } from 'next/server'
import { generateFiles } from '@/scripts/generate-mock-data.mjs'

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
  
  const files = generateFiles()
  return NextResponse.json(files)
}