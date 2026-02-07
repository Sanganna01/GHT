'use client'

import { CheckCircle, AlertCircle, AlertTriangle } from 'lucide-react'

type ComplianceStatus = 'Compliant' | 'Certified' | 'Review' | 'Non-Compliant'

interface ComplianceBadgeProps {
  status: ComplianceStatus
  score?: number
  showScore?: boolean
}

export default function ComplianceBadge({ 
  status, 
  score, 
  showScore = false 
}: ComplianceBadgeProps) {
  const getStatusConfig = (status: ComplianceStatus) => {
    switch (status) {
      case 'Compliant':
      case 'Certified':
        return {
          bg: 'bg-green-100',
          text: 'text-green-700',
          icon: CheckCircle,
          iconColor: 'text-green-600',
        }
      case 'Review':
        return {
          bg: 'bg-amber-100',
          text: 'text-amber-700',
          icon: AlertCircle,
          iconColor: 'text-amber-600',
        }
      case 'Non-Compliant':
        return {
          bg: 'bg-red-100',
          text: 'text-red-700',
          icon: AlertTriangle,
          iconColor: 'text-red-600',
        }
      default:
        return {
          bg: 'bg-slate-100',
          text: 'text-slate-700',
          icon: AlertCircle,
          iconColor: 'text-slate-600',
        }
    }
  }

  const config = getStatusConfig(status)
  const Icon = config.icon

  return (
    <div className={`flex items-center gap-2 px-3 py-1 ${config.bg} ${config.text} rounded-lg`}>
      <Icon className={`w-4 h-4 ${config.iconColor}`} />
      <span className="text-sm font-semibold">{status}</span>
      {showScore && score !== undefined && (
        <span className="text-xs ml-1">({score}%)</span>
      )}
    </div>
  )
}

