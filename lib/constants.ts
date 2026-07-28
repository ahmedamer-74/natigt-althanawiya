// Database and API constants
export const MAX_SEARCH_RESULTS_SEAT_NUMBER = 1 // Seat number should be exact match
export const MAX_SEARCH_RESULTS_NAME = 1000 // Show all matching names (up to 1000)
export const MAX_QUERY_LENGTH = 100
export const MIN_QUERY_LENGTH = 1

// File paths
export const EXCEL_FILE_PATH = "./student_results.xlsx"

// Messages
export const MESSAGES = {
  NO_RESULTS: "No student was found.",
  INVALID_QUERY: "Invalid search query. Please try again.",
  ERROR_LOADING: "Error loading results. Please try again.",
  SEARCH_PLACEHOLDER: "Search by Seat Number or Arabic Name",
  SEARCH_BUTTON: "Search",
  LOADING: "Searching...",
} as const
