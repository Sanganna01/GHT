'use client'

import { TrendingUp } from 'lucide-react'

interface QualityBadgeProps {
  score: number
  showIcon?: boolean
}

export default function QualityBadge({ score, showIcon = true }: QualityBadgeProps) {
  const getColor = (score: number) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 75) return 'text-blue-600'
    if (score >= 60) return 'text-amber-600'
    return 'text-red-600'
  }

  return (
    <div className={`flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-lg ${getColor(score)}`}>
      {showIcon && <TrendingUp className="w-4 h-4" />}
      <span className="text-sm font-semibold">{score}%</span>
    </div>
  )
}

