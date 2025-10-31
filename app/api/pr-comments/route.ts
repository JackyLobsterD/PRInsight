import { NextResponse } from 'next/server'
import { generateComments } from '@/scripts/generate-mock-data.mjs'
import type { CommentData } from '@/types'

export async function GET(): Promise<NextResponse<CommentData[]>> {
  const comments = generateComments()
  return NextResponse.json(comments)
}