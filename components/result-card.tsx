import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Award, User } from 'lucide-react'

interface ResultCardProps {
  seatNumber: string
  arabicName: string
  totalDegree: number
}

export function ResultCard({ seatNumber, arabicName, totalDegree }: ResultCardProps) {
  const getDegreeColor = (degree: number) => {
    if (degree >= 350) return 'bg-gradient-to-r from-green-500 to-emerald-500'
    if (degree >= 300) return 'bg-gradient-to-r from-blue-500 to-cyan-500'
    if (degree >= 250) return 'bg-gradient-to-r from-indigo-500 to-purple-500'
    if (degree >= 200) return 'bg-gradient-to-r from-orange-500 to-amber-500'
    return 'bg-gradient-to-r from-gray-500 to-slate-500'
  }

  return (
    <Card className="w-full border-0 shadow-lg hover:shadow-2xl transition-all duration-300 bg-white dark:bg-gray-800">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-xl text-right font-bold text-gray-900 dark:text-white" dir="rtl">
              {arabicName}
            </CardTitle>
          </div>
          <div 
            className={`${getDegreeColor(totalDegree)} text-white border-0 shadow-md px-3 py-1 rounded-full text-sm font-semibold`}
          >
            {totalDegree}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-4 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-indigo-50 dark:bg-indigo-950 rounded-xl p-4 border border-indigo-100 dark:border-indigo-900 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <User className="h-4 w-4 text-indigo-500" />
              <p className="text-xs text-muted-foreground">رقم الجلوس</p>
            </div>
            <p className="text-lg font-bold text-gray-900 dark:text-white" dir="rtl">
              {seatNumber}
            </p>
          </div>
          
          <div className="bg-purple-50 dark:bg-purple-950 rounded-xl p-4 border border-purple-100 dark:border-purple-900 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Award className="h-4 w-4 text-purple-500" />
              <p className="text-xs text-muted-foreground">المجموع الكلي</p>
            </div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {totalDegree}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
