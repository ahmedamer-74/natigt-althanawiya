import * as XLSX from 'xlsx'
import 'dotenv/config'
import { db, client } from '../lib/db'
import { students } from '../drizzle/schema'
import { excelRowSchema } from '../lib/validation'
import { normalizeArabic } from '../lib/normalizeArabic'

const EXCEL_FILE_PATH = process.env.EXCEL_FILE_PATH || "./student_results.xlsx"
const BATCH_SIZE = 1000

interface ExcelRow {
  seatNumber: string
  arabicName: string
  totalDegree: number
}

async function importResults() {
  console.log('📥 Starting Excel import...')

  let imported = 0
  let skipped = 0
  let updated = 0

  try {
    // Read Excel file
    console.log(`📂 Reading file: ${EXCEL_FILE_PATH}`)
    const workbook = XLSX.readFile(EXCEL_FILE_PATH)
    const sheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[sheetName]
    
    // Convert to JSON
    const rawData = XLSX.utils.sheet_to_json(worksheet) as any[]
    console.log(`📊 Found ${rawData.length} rows in Excel file`)

    // Process rows
    const validStudents: ExcelRow[] = []

    for (let i = 0; i < rawData.length; i++) {
      const row = rawData[i]
      
      try {
        // Map Excel columns to our schema
        // Excel has columns: seating_no, arabic_name, total_degree, student_case_desc
        const excelRow = {
          seatNumber: String(row.seating_no || '').trim(),
          arabicName: String(row.arabic_name || '').trim(),
          totalDegree: Number(row.total_degree || 0),
        }

        // Validate using Zod
        const validated = excelRowSchema.parse(excelRow)
        
        // Normalize Arabic name
        validated.arabicName = normalizeArabic(validated.arabicName)
        
        validStudents.push({
          ...validated,
          totalDegree: typeof validated.totalDegree === 'number' ? validated.totalDegree : parseFloat(validated.totalDegree)
        })
      } catch (error) {
        console.warn(`⚠️  Skipping row ${i + 1}: Invalid data`, error)
        skipped++
      }
    }

    console.log(`✅ Valid rows: ${validStudents.length}`)
    console.log(`❌ Skipped rows: ${skipped}`)

    // For large datasets, we'll insert all and skip checking existing records
    // This is faster and we can handle duplicates via database unique constraint
    const newStudents = validStudents
    const updateStudents: ExcelRow[] = []

    // Insert new students in batches
    if (newStudents.length > 0) {
      console.log(`➕ Inserting ${newStudents.length} new students in batches of ${BATCH_SIZE}...`)
      
      let successfullyInserted = 0
      let failedInserts = 0
      
      for (let i = 0; i < newStudents.length; i += BATCH_SIZE) {
        const batch = newStudents.slice(i, i + BATCH_SIZE)
        const studentsToInsert = batch.map(s => ({
          ...s,
          totalDegree: String(s.totalDegree)
        }))
        
        try {
          // Use onConflictDoNothing to handle duplicates
          await db.insert(students).values(studentsToInsert).onConflictDoNothing()
          successfullyInserted += batch.length
          console.log(`   ✅ Batch ${Math.floor(i / BATCH_SIZE) + 1}/${Math.ceil(newStudents.length / BATCH_SIZE)} processed (${batch.length} records)`)
        } catch (error: any) {
          console.log(`   ⚠️  Batch ${Math.floor(i / BATCH_SIZE) + 1} failed: ${error.message}`)
          failedInserts += batch.length
        }
      }
      
      imported = successfullyInserted
      skipped += failedInserts
    }

    // Update existing students (if needed)
    if (updateStudents.length > 0) {
      console.log(`🔄 Found ${updateStudents.length} existing students (skipping updates)`)
      updated = 0 // Not implementing updates as per requirements
    }

    // Print summary
    console.log('\n📋 Import Summary:')
    console.log(`✅ Imported: ${imported}`)
    console.log(`⏭️  Skipped: ${skipped}`)
    console.log(`🔄 Updated: ${updated}`)
    console.log(`📊 Total processed: ${rawData.length}`)
    console.log(`💡 Database will handle duplicate seat numbers automatically`)

  } catch (error) {
    console.error('❌ Import failed:', error)
    await client.end()
    process.exit(1)
  }

  console.log('\n✨ Import completed successfully!')
  await client.end()
  process.exit(0)
}

// Run the import
importResults()
