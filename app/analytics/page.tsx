'use client'

import { motion } from 'framer-motion'
import {
  TrendingUp,
  Users,
  Download,
  Database,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
} from 'lucide-react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area,
} from 'recharts'

export default function Analytics() {
  const usageData = [
    { month: 'Jan', datasets: 120, downloads: 450, users: 85 },
    { month: 'Feb', datasets: 135, downloads: 520, users: 92 },
    { month: 'Mar', datasets: 148, downloads: 580, users: 105 },
    { month: 'Apr', datasets: 162, downloads: 640, users: 118 },
    { month: 'May', datasets: 175, downloads: 720, users: 132 },
    { month: 'Jun', datasets: 189, downloads: 810, users: 145 },
  ]

  const categoryDistribution = [
    { name: 'Production', value: 35, color: '#0ea5e9' },
    { name: 'Storage', value: 28, color: '#22c55e' },
    { name: 'Transport', value: 20, color: '#f59e0b' },
    { name: 'Safety', value: 12, color: '#ef4444' },
    { name: 'Economics', value: 5, color: '#8b5cf6' },
  ]

  const topDatasets = [
    { name: 'Global Production Capacity', downloads: 1247, growth: 12 },
    { name: 'Storage Material Properties', downloads: 892, growth: 8 },
    { name: 'Electrolyzer Performance', downloads: 1023, growth: 15 },
    { name: 'Safety Incidents Database', downloads: 654, growth: 5 },
    { name: 'Transport Infrastructure', downloads: 756, growth: 10 },
  ]

  const userActivity = [
    { hour: '00:00', active: 45 },
    { hour: '04:00', active: 32 },
    { hour: '08:00', active: 120 },
    { hour: '12:00', active: 185 },
    { hour: '16:00', active: 165 },
    { hour: '20:00', active: 95 },
  ]

  const metrics = [
    { label: 'Total Downloads', value: '8,240', change: '+15%', icon: Download, color: 'primary' },
    { label: 'Active Users', value: '1,247', change: '+12%', icon: Users, color: 'hydrogen' },
    { label: 'Datasets', value: '523', change: '+8%', icon: Database, color: 'primary' },
    { label: 'Growth Rate', value: '23%', change: '+5%', icon: TrendingUp, color: 'hydrogen' },
  ]

  return (
    <div className="min-h-screen p-6 pt-24">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-display font-bold text-gradient mb-2">
            Analytics & Insights
          </h1>
          <p className="text-slate-600">Comprehensive analytics for hydrogen research data platform</p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass-effect rounded-2xl p-6 card-hover"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br from-${metric.color}-500 to-${metric.color === 'primary' ? 'hydrogen' : 'primary'}-500 rounded-xl flex items-center justify-center`}>
                  <metric.icon className="w-6 h-6 text-white" />
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-semibold">
                  {metric.change}
                </span>
              </div>
              <div className="text-3xl font-display font-bold text-gradient mb-1">
                {metric.value}
              </div>
              <div className="text-slate-600 font-medium">{metric.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Usage Trends */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-effect rounded-2xl p-6"
          >
            <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary-600" />
              Platform Usage Trends
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={usageData}>
                <defs>
                  <linearGradient id="colorDatasets" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorDownloads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="datasets"
                  stroke="#0ea5e9"
                  fillOpacity={1}
                  fill="url(#colorDatasets)"
                />
                <Area
                  type="monotone"
                  dataKey="downloads"
                  stroke="#22c55e"
                  fillOpacity={1}
                  fill="url(#colorDownloads)"
                />
                <Legend />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-effect rounded-2xl p-6"
          >
            <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
              <PieChartIcon className="w-5 h-5 text-hydrogen-600" />
              Dataset Categories
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Top Datasets & User Activity */}
        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-effect rounded-2xl p-6"
          >
            <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary-600" />
              Top Datasets
            </h3>
            <div className="space-y-4">
              {topDatasets.map((dataset, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <div className="flex-1">
                    <div className="font-semibold text-slate-800 mb-1">{dataset.name}</div>
                    <div className="text-sm text-slate-600">{dataset.downloads.toLocaleString()} downloads</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-semibold text-green-600">+{dataset.growth}%</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-effect rounded-2xl p-6"
          >
            <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
              <Users className="w-5 h-5 text-hydrogen-600" />
              User Activity Pattern
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={userActivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="hour" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="active" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

