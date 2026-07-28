import { SearchX } from 'lucide-react'
import { MESSAGES } from '@/lib/constants'

export function EmptyState() {
  return (
    <div className="text-center py-12">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-50 dark:bg-indigo-950 rounded-full mb-4">
        <SearchX className="h-10 w-10 text-indigo-400 dark:text-indigo-300" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
        لا توجد نتائج
      </h3>
      <p className="text-gray-600 dark:text-gray-300" dir="rtl">
        {MESSAGES.NO_RESULTS}
      </p>
    </div>
  )
}
