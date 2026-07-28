import { z } from "zod"

// Student validation schema
export const studentSchema = z.object({
  seatNumber: z.string().min(1, "Seat number is required").max(20, "Seat number too long"),
  arabicName: z.string().min(1, "Arabic name is required").max(100, "Name too long"),
  totalDegree: z.coerce.number().min(0, "Total degree must be non-negative").max(1000, "Total degree too high"),
})

// Search query validation
export const searchQuerySchema = z.object({
  query: z.string().min(1, "Search query is required").max(100, "Search query too long").trim(),
})

// Excel row validation schema
export const excelRowSchema = z.object({
  seatNumber: z.string().min(1, "Seat number is required"),
  arabicName: z.string().min(1, "Arabic name is required"),
  totalDegree: z.union([z.number(), z.string()]).transform((val) => {
    const num = typeof val === 'string' ? parseFloat(val) : val
    if (isNaN(num) || num < 0) {
      throw new Error('Total degree must be a non-negative number')
    }
    return num
  }),
})

export type StudentInput = z.infer<typeof studentSchema>
export type SearchQueryInput = z.infer<typeof searchQuerySchema>
export type ExcelRowInput = z.infer<typeof excelRowSchema>
