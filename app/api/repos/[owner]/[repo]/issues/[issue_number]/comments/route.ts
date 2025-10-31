import { NextResponse } from 'next/server'
import { generateComments } from '@/scripts/generate-mock-data.mjs'

export async function GET(
  request: Request,
  { params }: { params: { owner: string; repo: string; issue_number: string } }
) {
  const { owner, repo, issue_number } = params
  
  if (!owner || !repo || !issue_number) {
    return NextResponse.json(
      { message: 'missing parameters' },
      { status: 400 }
    )
  }
  
  const comments = generateComments()
  return NextResponse.json(comments)
}