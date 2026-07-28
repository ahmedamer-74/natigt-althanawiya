import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { students } from '@/drizzle/schema'
import { searchQuerySchema } from '@/lib/validation'
import { MAX_SEARCH_RESULTS_SEAT_NUMBER, MAX_SEARCH_RESULTS_NAME } from '@/lib/constants'
import { normalizeArabic } from '@/lib/normalizeArabic'
import { eq, ilike, or, sql } from 'drizzle-orm'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get('query')

    // Validate query
    const validationResult = searchQuerySchema.safeParse({ query })
    if (!validationResult.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid search query' },
        { status: 400 }
      )
    }

    const normalizedQuery = normalizeArabic(query!)

    // Check if query is numeric (seat number search)
    const isNumeric = /^\d+$/.test(normalizedQuery)

    let results

    if (isNumeric) {
      // Search by seat number (exact match)
      results = await db
        .select({
          seatNumber: students.seatNumber,
          arabicName: students.arabicName,
          totalDegree: students.totalDegree,
        })
        .from(students)
        .where(eq(students.seatNumber, normalizedQuery))
        .limit(MAX_SEARCH_RESULTS_SEAT_NUMBER)
    } else {
      // Search by Arabic name (fuzzy match)
      // Normalize the name in the database for comparison
      const normalizedArabicName = sql`REPLACE(REPLACE(REPLACE(${students.arabicName}, 'أ', 'ا'), 'إ', 'ا'), 'آ', 'ا')`
      
      results = await db
        .select({
          seatNumber: students.seatNumber,
          arabicName: students.arabicName,
          totalDegree: students.totalDegree,
        })
        .from(students)
        .where(ilike(normalizedArabicName, `%${normalizedQuery}%`))
        .limit(MAX_SEARCH_RESULTS_NAME)
    }

    // Convert numeric degrees to numbers for JSON response
    const formattedResults = results?.map(r => ({
      ...r,
      totalDegree: Number(r.totalDegree)
    })) || []

    return NextResponse.json({
      success: true,
      results: formattedResults,
    })
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
