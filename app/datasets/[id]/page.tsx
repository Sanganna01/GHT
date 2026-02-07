'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Download, Calendar, User, Database, Tag, TrendingUp, FileText } from 'lucide-react'
import { api, Dataset } from '@/lib/api'

export default function DatasetDetail() {
  const params = useParams()
  const router = useRouter()
  const [dataset, setDataset] = useState<Dataset | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDataset = async () => {
      try {
        const data = await api.getDataset(Number(params.id))
        setDataset(data)
      } catch (error) {
        console.error('Failed to fetch dataset:', error)
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      fetchDataset()
    }
  }, [params.id])

  const handleDownload = async () => {
    if (dataset) {
      try {
        await api.downloadDataset(dataset.id)
        // Show success message or update UI
      } catch (error) {
        console.error('Failed to record download:', error)
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen p-6 pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading dataset...</p>
        </div>
      </div>
    )
  }

  if (!dataset) {
    return (
      <div className="min-h-screen p-6 pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-slate-600 mb-4">Dataset not found</p>
          <button
            onClick={() => router.push('/datasets')}
            className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Back to Datasets
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6 pt-24">
      <div className="container mx-auto max-w-4xl">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Datasets
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-effect rounded-2xl p-8"
        >
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-hydrogen-500 rounded-xl flex items-center justify-center">
                  <Database className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-display font-bold text-slate-800 mb-2">
                    {dataset.title}
                  </h1>
                  <div className="flex items-center gap-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      {dataset.quality}% Quality
                    </span>
                    <span className="flex items-center gap-1">
                      <Download className="w-4 h-4" />
                      {dataset.downloads.toLocaleString()} downloads
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-display font-bold mb-3 text-slate-800">Description</h2>
            <p className="text-slate-600 leading-relaxed">{dataset.description}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Tag className="w-5 h-5 text-primary-600" />
                <div>
                  <div className="text-sm text-slate-600">Category</div>
                  <div className="font-semibold text-slate-800">{dataset.category}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Database className="w-5 h-5 text-primary-600" />
                <div>
                  <div className="text-sm text-slate-600">Size & Records</div>
                  <div className="font-semibold text-slate-800">
                    {dataset.size} • {dataset.records.toLocaleString()} records
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-hydrogen-600" />
                <div>
                  <div className="text-sm text-slate-600">Author</div>
                  <div className="font-semibold text-slate-800">{dataset.author}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-hydrogen-600" />
                <div>
                  <div className="text-sm text-slate-600">Last Updated</div>
                  <div className="font-semibold text-slate-800">{dataset.lastUpdated}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-display font-bold mb-3 text-slate-800">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {dataset.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-primary-100 text-primary-700 rounded-lg text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-6 border-t border-slate-200">
            <button
              onClick={handleDownload}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-primary-600 to-hydrogen-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              Download Dataset
            </button>
            <button className="px-6 py-3 bg-white text-primary-700 rounded-lg font-semibold hover:bg-slate-50 border border-slate-200 transition-all duration-300 flex items-center justify-center gap-2">
              <FileText className="w-5 h-5" />
              View Documentation
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

