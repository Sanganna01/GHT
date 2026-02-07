'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Database, Download, Eye, Tag, User, Calendar, TrendingUp } from 'lucide-react'
import QualityBadge from './QualityBadge'

export interface Dataset {
  id: number
  title: string
  description: string
  category: string
  size: string
  records: number
  lastUpdated: string
  author: string
  downloads: number
  quality: number
  tags: string[]
}

interface DatasetCardProps {
  dataset: Dataset
  index?: number
}

export default function DatasetCard({ dataset, index = 0 }: DatasetCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="glass-effect rounded-2xl p-6 card-hover flex flex-col"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-hydrogen-500 rounded-xl flex items-center justify-center">
          <Database className="w-6 h-6 text-white" />
        </div>
        <QualityBadge score={dataset.quality} />
      </div>

      <h3 className="text-xl font-display font-bold mb-2 text-slate-800">
        {dataset.title}
      </h3>
      <p className="text-slate-600 text-sm mb-4 flex-1 line-clamp-3">
        {dataset.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {dataset.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-lg font-medium"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="space-y-2 mb-4 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <Tag className="w-4 h-4" />
          <span>{dataset.category}</span>
        </div>
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4" />
          <span>{dataset.size} • {dataset.records.toLocaleString()} records</span>
        </div>
        <div className="flex items-center gap-2">
          <User className="w-4 h-4" />
          <span>{dataset.author}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          <span>Updated {dataset.lastUpdated}</span>
        </div>
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4" />
          <span>{dataset.downloads.toLocaleString()} downloads</span>
        </div>
      </div>

      <div className="flex gap-2 pt-4 border-t border-slate-200">
        <Link
          href={`/datasets/${dataset.id}`}
          className="flex-1 px-4 py-2 bg-gradient-to-r from-primary-600 to-hydrogen-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
        >
          <Eye className="w-4 h-4" />
          View
        </Link>
        <button className="px-4 py-2 bg-white text-primary-700 rounded-lg font-semibold hover:bg-slate-50 border border-slate-200 transition-all duration-300 flex items-center justify-center gap-2">
          <Download className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  )
}

