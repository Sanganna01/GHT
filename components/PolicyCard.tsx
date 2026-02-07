'use client'

import { motion } from 'framer-motion'
import { FileText, Clock, TrendingUp } from 'lucide-react'
import ComplianceBadge from './ComplianceBadge'

export interface Policy {
  id: number
  title: string
  status: 'Active' | 'Review' | 'Draft'
  lastUpdated: string
  compliance: number
  description: string
}

interface PolicyCardProps {
  policy: Policy
  index?: number
}

export default function PolicyCard({ policy, index = 0 }: PolicyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-effect rounded-2xl p-6 card-hover"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-hydrogen-500 rounded-xl flex items-center justify-center">
          <FileText className="w-6 h-6 text-white" />
        </div>
        <ComplianceBadge 
          status={policy.status === 'Active' ? 'Compliant' : 'Review'} 
        />
      </div>
      <h3 className="text-xl font-display font-bold mb-2 text-slate-800">
        {policy.title}
      </h3>
      <p className="text-slate-600 mb-4">{policy.description}</p>
      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Clock className="w-4 h-4" />
          Updated {policy.lastUpdated}
        </div>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary-600" />
          <span className="font-bold text-primary-600">{policy.compliance}%</span>
        </div>
      </div>
    </motion.div>
  )
}

