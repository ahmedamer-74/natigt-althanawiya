import { pgTable, serial, text, numeric, timestamp } from 'drizzle-orm/pg-core'

export const students = pgTable('students', {
  id: serial('id').primaryKey(),
  seatNumber: text('seat_number').notNull().unique(),
  arabicName: text('arabic_name').notNull(),
  totalDegree: numeric('total_degree', { precision: 5, scale: 2 }).notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

export type Student = typeof students.$inferSelect
export type NewStudent = typeof students.$inferInsert
