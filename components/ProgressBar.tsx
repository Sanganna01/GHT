'use client'

import { motion } from 'framer-motion'

interface ProgressBarProps {
  value: number
  max?: number
  showLabel?: boolean
  label?: string
  color?: 'primary' | 'hydrogen' | 'green' | 'red' | 'amber'
  animated?: boolean
  delay?: number
}

export default function ProgressBar({ 
  value, 
  max = 100,
  showLabel = false,
  label,
  color = 'primary',
  animated = true,
  delay = 0
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100)

  const colorStyles = {
    primary: 'bg-gradient-to-r from-primary-600 to-hydrogen-600',
    hydrogen: 'bg-gradient-to-r from-hydrogen-600 to-primary-600',
    green: 'bg-green-600',
    red: 'bg-red-600',
    amber: 'bg-amber-600',
  }

  const content = (
    <div className="w-full bg-slate-200 rounded-full h-3">
      {animated ? (
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, delay }}
          className={`${colorStyles[color]} h-3 rounded-full`}
        />
      ) : (
        <div 
          className={`${colorStyles[color]} h-3 rounded-full`}
          style={{ width: `${percentage}%` }}
        />
      )}
    </div>
  )

  if (showLabel || label) {
    return (
      <div className="space-y-2">
        {label && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-700 font-medium">{label}</span>
            <span className="text-slate-600">{value}%</span>
          </div>
        )}
        {content}
      </div>
    )
  }

  return content
}

