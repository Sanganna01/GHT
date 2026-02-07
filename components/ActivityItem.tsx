'use client'

import { motion } from 'framer-motion'
import { Database, Lock, Shield, CheckCircle, LucideIcon } from 'lucide-react'

type ActivityType = 'upload' | 'policy' | 'audit' | 'quality'

interface ActivityItemProps {
  action: string
  user: string
  time: string
  type: ActivityType
  index?: number
}

const activityIcons: Record<ActivityType, LucideIcon> = {
  upload: Database,
  policy: Lock,
  audit: Shield,
  quality: CheckCircle,
}

const activityColors: Record<ActivityType, { bg: string; icon: string }> = {
  upload: { bg: 'bg-primary-100', icon: 'text-primary-600' },
  policy: { bg: 'bg-hydrogen-100', icon: 'text-hydrogen-600' },
  audit: { bg: 'bg-amber-100', icon: 'text-amber-600' },
  quality: { bg: 'bg-green-100', icon: 'text-green-600' },
}

export default function ActivityItem({ 
  action, 
  user, 
  time, 
  type,
  index = 0 
}: ActivityItemProps) {
  const Icon = activityIcons[type]
  const colors = activityColors[type]

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl"
    >
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colors.bg}`}>
        <Icon className={`w-5 h-5 ${colors.icon}`} />
      </div>
      <div className="flex-1">
        <div className="font-semibold text-slate-800">{action}</div>
        <div className="text-sm text-slate-600">{user} • {time}</div>
      </div>
    </motion.div>
  )
}

