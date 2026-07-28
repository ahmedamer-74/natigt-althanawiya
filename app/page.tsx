import { ClientSearchForm } from '@/components/client-search-form'
import { GraduationCap, Sparkles } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-indigo-950 dark:to-purple-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300 dark:bg-purple-900 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-20 animate-[blob_7s_infinite]" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-pink-300 dark:bg-pink-900 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-20 animate-[blob_7s_infinite_2s]" />
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-indigo-300 dark:bg-indigo-900 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-20 animate-[blob_7s_infinite_4s]" />
      </div>

      <div className="w-full max-w-3xl space-y-8 relative z-10">
        {/* Header */}
        <div className="text-center space-y-6">
          <div className="flex justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur-xl opacity-20 animate-pulse" />
            <div className="relative bg-white dark:bg-gray-800 p-6 rounded-full shadow-2xl border border-indigo-100 dark:border-indigo-900">
              <GraduationCap className="h-16 w-16 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400" />
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-500 animate-pulse" />
              <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                نتائج الطلاب
              </h1>
              <Sparkles className="h-5 w-5 text-pink-500 animate-pulse" />
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-lg font-light">
              ابحث عن نتيجتك باستخدام رقم الجلوس أو الاسم
            </p>
          </div>
        </div>

        {/* Search Form */}
        <ClientSearchForm />
      </div>
    </div>
  )
}
