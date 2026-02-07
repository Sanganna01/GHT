'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Search, Filter, Download, Eye, Database, Calendar, User, Tag, TrendingUp } from 'lucide-react'

interface Dataset {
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

export default function Datasets() {
  const [datasets, setDatasets] = useState<Dataset[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  useEffect(() => {
    // Simulate API call
    const mockDatasets: Dataset[] = [
      {
        id: 1,
        title: 'Global Hydrogen Production Capacity 2020-2024',
        description: 'Comprehensive dataset covering hydrogen production capacity across different regions, technologies, and time periods.',
        category: 'Production',
        size: '2.4 MB',
        records: 15420,
        lastUpdated: '2024-01-15',
        author: 'International Energy Agency',
        downloads: 1247,
        quality: 95,
        tags: ['production', 'capacity', 'global', 'renewable'],
      },
      {
        id: 2,
        title: 'Hydrogen Storage Material Properties',
        description: 'Detailed properties of metal hydrides, liquid organic hydrogen carriers, and other storage materials.',
        category: 'Storage',
        size: '5.8 MB',
        records: 8230,
        lastUpdated: '2024-01-10',
        author: 'Materials Research Institute',
        downloads: 892,
        quality: 92,
        tags: ['storage', 'materials', 'hydrides', 'LOHC'],
      },
      {
        id: 3,
        title: 'Hydrogen Safety Incidents Database',
        description: 'Historical data on hydrogen-related safety incidents, causes, and preventive measures.',
        category: 'Safety',
        size: '1.2 MB',
        records: 3420,
        lastUpdated: '2024-01-08',
        author: 'Safety Research Council',
        downloads: 654,
        quality: 88,
        tags: ['safety', 'incidents', 'prevention', 'compliance'],
      },
      {
        id: 4,
        title: 'Electrolyzer Performance Metrics',
        description: 'Performance data for various electrolyzer technologies including efficiency, cost, and operational parameters.',
        category: 'Production',
        size: '3.6 MB',
        records: 11200,
        lastUpdated: '2024-01-12',
        author: 'Electrolysis Research Lab',
        downloads: 1023,
        quality: 90,
        tags: ['electrolysis', 'performance', 'efficiency', 'technology'],
      },
      {
        id: 5,
        title: 'Hydrogen Transport Infrastructure',
        description: 'Data on hydrogen pipelines, shipping routes, and transportation infrastructure globally.',
        category: 'Transport',
        size: '4.2 MB',
        records: 6780,
        lastUpdated: '2024-01-14',
        author: 'Transportation Authority',
        downloads: 756,
        quality: 87,
        tags: ['transport', 'infrastructure', 'pipelines', 'logistics'],
      },
      {
        id: 6,
        title: 'Fuel Cell Vehicle Performance Data',
        description: 'Real-world performance data from fuel cell vehicles including efficiency, range, and emissions.',
        category: 'Transport',
        size: '6.1 MB',
        records: 18900,
        lastUpdated: '2024-01-11',
        author: 'Automotive Research Center',
        downloads: 1123,
        quality: 93,
        tags: ['vehicles', 'fuel-cells', 'performance', 'automotive'],
      },
      {
        id: 7,
        title: 'Hydrogen Purity Standards Database',
        description: 'International standards and specifications for hydrogen purity across different applications.',
        category: 'Safety',
        size: '890 KB',
        records: 2100,
        lastUpdated: '2024-01-09',
        author: 'Standards Organization',
        downloads: 432,
        quality: 96,
        tags: ['purity', 'standards', 'quality', 'specifications'],
      },
      {
        id: 8,
        title: 'Renewable Hydrogen Cost Analysis',
        description: 'Economic analysis of renewable hydrogen production costs across different regions and technologies.',
        category: 'Production',
        size: '2.8 MB',
        records: 9450,
        lastUpdated: '2024-01-13',
        author: 'Economic Research Institute',
        downloads: 987,
        quality: 91,
        tags: ['economics', 'cost', 'renewable', 'analysis'],
      },
    ]
    setDatasets(mockDatasets)
  }, [])

  const categories = ['all', 'Production', 'Storage', 'Transport', 'Safety']

  const filteredDatasets = datasets.filter(dataset => {
    const matchesSearch = dataset.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dataset.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dataset.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || dataset.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen p-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-display font-bold text-gradient mb-2">
            Hydrogen Research Datasets
          </h1>
          <p className="text-slate-600">Explore and access comprehensive datasets for hydrogen research</p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="glass-effect rounded-2xl p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search datasets by title, description, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                      selectedCategory === category
                        ? 'bg-gradient-to-r from-primary-600 to-hydrogen-600 text-white shadow-lg'
                        : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                    }`}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <div className="mb-6 text-slate-600">
          Found <span className="font-bold text-primary-600">{filteredDatasets.length}</span> datasets
        </div>

        {/* Dataset Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDatasets.map((dataset, index) => (
            <motion.div
              key={dataset.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-effect rounded-2xl p-6 card-hover flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-hydrogen-500 rounded-xl flex items-center justify-center">
                  <Database className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-lg">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-semibold text-green-600">{dataset.quality}%</span>
                </div>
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
          ))}
        </div>

        {filteredDatasets.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Database className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-xl text-slate-600">No datasets found matching your criteria</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}

