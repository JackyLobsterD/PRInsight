import { NextResponse } from 'next/server'
import { generateFiles } from '@/scripts/generate-mock-data.mjs'
import type { PRFileData } from '@/types'

export async function GET(): Promise<NextResponse<PRFileData[]>> {
  const files = generateFiles()
  return NextResponse.json(files)
}