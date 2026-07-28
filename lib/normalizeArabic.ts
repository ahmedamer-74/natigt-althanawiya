/**
 * Normalizes Arabic text for consistent search
 * - Converts أ, إ, آ to ا
 * - Removes extra spaces
 * - Trims whitespace
 */
export function normalizeArabic(text: string): string {
  return text
    // Normalize Arabic alef variants
    .replace(/[أإآ]/g, 'ا')
    // Remove extra spaces
    .replace(/\s+/g, ' ')
    // Trim whitespace
    .trim()
}
