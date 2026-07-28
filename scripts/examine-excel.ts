import * as XLSX from 'xlsx'
import 'dotenv/config'

const EXCEL_FILE_PATH = "./student_results.xlsx"

try {
  console.log('📂 Reading Excel file...')
  const workbook = XLSX.readFile(EXCEL_FILE_PATH)
  const sheetName = workbook.SheetNames[0]
  const worksheet = workbook.Sheets[sheetName]
  
  // Get the first row to see column headers
  const headers = XLSX.utils.sheet_to_json(worksheet, { header: 1 })[0] as string[]
  
  console.log('📊 Column Headers:')
  console.log(headers)
  
  // Show first few rows as sample
  const sampleData = XLSX.utils.sheet_to_json(worksheet)
  console.log('\n📋 Sample Data (first 3 rows):')
  console.log(JSON.stringify(sampleData.slice(0, 3), null, 2))
  
  console.log(`\n📈 Total rows: ${sampleData.length}`)
  
} catch (error) {
  console.error('❌ Error reading Excel file:', error)
  process.exit(1)
}
