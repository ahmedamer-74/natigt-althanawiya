'use client'

import { useState } from 'react'
import { SearchForm } from '@/components/search-form'
import { ResultCard } from '@/components/result-card'
import { LoadingSkeleton } from '@/components/loading'
import { EmptyState } from '@/components/empty-state'
import { Button } from '@/components/ui/button'
import { ChevronRight, ChevronLeft } from 'lucide-react'

interface SearchResult {
  seatNumber: string
  arabicName: string
  totalDegree: number
}

const RESULTS_PER_PAGE = 50

export function ClientSearchForm() {
  const [results, setResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)

  const handleSearch = async (query: string) => {
    setIsLoading(true)
    setHasSearched(true)
    setResults([])
    setCurrentPage(1)

    try {
      const response = await fetch(`/api/search?query=${encodeURIComponent(query)}`)
      const data = await response.json()

      if (data.success) {
        setResults(data.results)
      }
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const totalPages = Math.ceil(results.length / RESULTS_PER_PAGE)
  const startIndex = (currentPage - 1) * RESULTS_PER_PAGE
  const endIndex = startIndex + RESULTS_PER_PAGE
  const currentResults = results.slice(startIndex, endIndex)

  const handlePreviousPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1))
  }

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages))
  }

  return (
    <div className="space-y-8">
      <SearchForm onSearch={handleSearch} isLoading={isLoading} />

      {isLoading && <LoadingSkeleton />}

      {!isLoading && hasSearched && results.length === 0 && <EmptyState />}

      {!isLoading && results.length > 0 && (
        <div className="space-y-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white dark:bg-gray-800 px-6 py-3 rounded-full shadow-lg border border-indigo-100 dark:border-indigo-900">
              <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                {results.length}
              </span>
              <span className="text-sm text-gray-600 dark:text-gray-300">
                نتيجة
              </span>
            </div>
          </div>
          
          <div className="space-y-4">
            {currentResults.map((result, index) => (
              <ResultCard
                key={`${result.seatNumber}-${startIndex + index}`}
                seatNumber={result.seatNumber}
                arabicName={result.arabicName}
                totalDegree={result.totalDegree}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4">
              <Button
                onClick={handlePreviousPage}
                disabled={currentPage === 1}
                variant="outline"
                size="lg"
                className="bg-white dark:bg-gray-800 border-indigo-200 dark:border-indigo-800 hover:bg-indigo-50 dark:hover:bg-indigo-950"
              >
                <ChevronRight className="h-4 w-4 ml-2" />
                السابق
              </Button>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                  {currentPage}
                </span>
                <span className="text-sm text-gray-500">
                  من
                </span>
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  {totalPages}
                </span>
              </div>
              <Button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                variant="outline"
                size="lg"
                className="bg-white dark:bg-gray-800 border-indigo-200 dark:border-indigo-800 hover:bg-indigo-50 dark:hover:bg-indigo-950"
              >
                التالي
                <ChevronLeft className="h-4 w-4 mr-2" />
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
