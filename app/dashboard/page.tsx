'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Database,
  Shield,
  TrendingUp,
  Users,
  FileText,
  AlertCircle,
  CheckCircle,
  Activity,
  BarChart3,
  Lock,
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalDatasets: 0,
    activeUsers: 0,
    complianceScore: 0,
    dataQuality: 0,
  })

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setStats({
        totalDatasets: 523,
        activeUsers: 1247,
        complianceScore: 94,
        dataQuality: 87,
      })
    }, 500)
  }, [])

  const chartData = [
    { name: 'Jan', datasets: 45, users: 120 },
    { name: 'Feb', datasets: 52, users: 135 },
    { name: 'Mar', datasets: 48, users: 142 },
    { name: 'Apr', datasets: 61, users: 158 },
    { name: 'May', datasets: 55, users: 165 },
    { name: 'Jun', datasets: 67, users: 180 },
  ]

  const categoryData = [
    { name: 'Production', value: 35, color: '#0ea5e9' },
    { name: 'Storage', value: 28, color: '#22c55e' },
    { name: 'Transport', value: 20, color: '#f59e0b' },
    { name: 'Safety', value: 17, color: '#ef4444' },
  ]

  const complianceData = [
    { name: 'GDPR', status: 'Compliant', score: 98 },
    { name: 'ISO 27001', status: 'Compliant', score: 95 },
    { name: 'NIST', status: 'Compliant', score: 92 },
    { name: 'HIPAA', status: 'Review', score: 88 },
  ]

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
            Data Governance Dashboard
          </h1>
          <p className="text-slate-600">Comprehensive overview of your hydrogen research data platform</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { icon: Database, label: 'Total Datasets', value: stats.totalDatasets, color: 'primary' },
            { icon: Users, label: 'Active Users', value: stats.activeUsers, color: 'hydrogen' },
            { icon: Shield, label: 'Compliance Score', value: `${stats.complianceScore}%`, color: 'primary' },
            { icon: TrendingUp, label: 'Data Quality', value: `${stats.dataQuality}%`, color: 'hydrogen' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="glass-effect rounded-2xl p-6 card-hover"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br from-${stat.color}-500 to-${stat.color === 'primary' ? 'hydrogen' : 'primary'}-500 rounded-xl flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-display font-bold text-gradient">
                  {stat.value}
                </div>
              </div>
              <div className="text-slate-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Growth Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-effect rounded-2xl p-6"
          >
            <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary-600" />
              Platform Growth
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="datasets"
                  stroke="#0ea5e9"
                  strokeWidth={3}
                  dot={{ fill: '#0ea5e9', r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#22c55e"
                  strokeWidth={3}
                  dot={{ fill: '#22c55e', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Category Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-effect rounded-2xl p-6"
          >
            <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-hydrogen-600" />
              Dataset Categories
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Compliance & Quality */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Compliance Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-effect rounded-2xl p-6"
          >
            <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary-600" />
              Compliance Status
            </h3>
            <div className="space-y-4">
              {complianceData.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    {item.status === 'Compliant' ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-amber-500" />
                    )}
                    <div>
                      <div className="font-semibold text-slate-800">{item.name}</div>
                      <div className="text-sm text-slate-600">{item.status}</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-primary-600">{item.score}%</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-effect rounded-2xl p-6"
          >
            <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-hydrogen-600" />
              Recent Activity
            </h3>
            <div className="space-y-4">
              {[
                { action: 'New dataset uploaded', user: 'Dr. Sarah Chen', time: '2 hours ago', type: 'upload' },
                { action: 'Privacy policy updated', user: 'Admin', time: '5 hours ago', type: 'policy' },
                { action: 'Compliance audit completed', user: 'System', time: '1 day ago', type: 'audit' },
                { action: 'Data quality check passed', user: 'System', time: '2 days ago', type: 'quality' },
              ].map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    activity.type === 'upload' ? 'bg-primary-100' :
                    activity.type === 'policy' ? 'bg-hydrogen-100' :
                    activity.type === 'audit' ? 'bg-amber-100' : 'bg-green-100'
                  }`}>
                    {activity.type === 'upload' ? <Database className="w-5 h-5 text-primary-600" /> :
                     activity.type === 'policy' ? <Lock className="w-5 h-5 text-hydrogen-600" /> :
                     activity.type === 'audit' ? <Shield className="w-5 h-5 text-amber-600" /> :
                     <CheckCircle className="w-5 h-5 text-green-600" />}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-slate-800">{activity.action}</div>
                    <div className="text-sm text-slate-600">{activity.user} • {activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

