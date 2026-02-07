'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Shield,
  CheckCircle,
  AlertTriangle,
  FileText,
  Users,
  Lock,
  Settings,
  TrendingUp,
  Clock,
  Award,
  Eye,
} from 'lucide-react'

export default function Governance() {
  const [activeTab, setActiveTab] = useState('policies')

  const policies = [
    {
      id: 1,
      title: 'Data Classification Policy',
      status: 'Active',
      lastUpdated: '2024-01-15',
      compliance: 98,
      description: 'Defines data classification levels and handling requirements for hydrogen research data.',
    },
    {
      id: 2,
      title: 'Access Control Policy',
      status: 'Active',
      lastUpdated: '2024-01-12',
      compliance: 95,
      description: 'Establishes role-based access controls and authentication requirements.',
    },
    {
      id: 3,
      title: 'Data Retention Policy',
      status: 'Active',
      lastUpdated: '2024-01-10',
      compliance: 92,
      description: 'Specifies data retention periods and archival procedures.',
    },
    {
      id: 4,
      title: 'Data Quality Standards',
      status: 'Review',
      lastUpdated: '2024-01-08',
      compliance: 88,
      description: 'Quality metrics and validation requirements for dataset submissions.',
    },
  ]

  const standards = [
    { name: 'ISO/IEC 27001', status: 'Certified', score: 98 },
    { name: 'GDPR Compliance', status: 'Compliant', score: 96 },
    { name: 'NIST Framework', status: 'Compliant', score: 94 },
    { name: 'ISO 9001', status: 'Certified', score: 92 },
  ]

  const audits = [
    {
      id: 1,
      type: 'Security Audit',
      date: '2024-01-15',
      status: 'Passed',
      findings: 2,
      severity: 'Low',
    },
    {
      id: 2,
      type: 'Compliance Review',
      date: '2024-01-10',
      status: 'Passed',
      findings: 0,
      severity: 'None',
    },
    {
      id: 3,
      type: 'Data Quality Assessment',
      date: '2024-01-05',
      status: 'Passed',
      findings: 5,
      severity: 'Low',
    },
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
            Data Governance
          </h1>
          <p className="text-slate-600">Comprehensive governance framework for hydrogen research data</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {['policies', 'standards', 'audits', 'roles'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-primary-600 to-hydrogen-600 text-white shadow-lg'
                  : 'glass-effect text-slate-700 hover:bg-white'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Policies Tab */}
        {activeTab === 'policies' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              {policies.map((policy, index) => (
                <motion.div
                  key={policy.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-effect rounded-2xl p-6 card-hover"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-hydrogen-500 rounded-xl flex items-center justify-center">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <span className={`px-3 py-1 rounded-lg text-sm font-semibold ${
                      policy.status === 'Active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {policy.status}
                    </span>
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
              ))}
            </div>
          </motion.div>
        )}

        {/* Standards Tab */}
        {activeTab === 'standards' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              {standards.map((standard, index) => (
                <motion.div
                  key={standard.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-effect rounded-2xl p-6 card-hover"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-hydrogen-500 rounded-xl flex items-center justify-center">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-display font-bold text-slate-800">
                          {standard.name}
                        </h3>
                        <p className="text-sm text-slate-600">{standard.status}</p>
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-gradient">{standard.score}%</div>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-3">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${standard.score}%` }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                      className="bg-gradient-to-r from-primary-600 to-hydrogen-600 h-3 rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Audits Tab */}
        {activeTab === 'audits' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="glass-effect rounded-2xl p-6">
              <h3 className="text-2xl font-display font-bold mb-6">Audit History</h3>
              <div className="space-y-4">
                {audits.map((audit, index) => (
                  <motion.div
                    key={audit.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-slate-50 rounded-xl"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        audit.status === 'Passed'
                          ? 'bg-green-100'
                          : 'bg-red-100'
                      }`}>
                        {audit.status === 'Passed' ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : (
                          <AlertTriangle className="w-6 h-6 text-red-600" />
                        )}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800">{audit.type}</div>
                        <div className="text-sm text-slate-600">{audit.date}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-semibold ${
                        audit.status === 'Passed' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {audit.status}
                      </div>
                      <div className="text-sm text-slate-600">
                        {audit.findings} findings • {audit.severity} severity
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Roles Tab */}
        {activeTab === 'roles' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              { role: 'Admin', permissions: 12, users: 5, icon: Settings },
              { role: 'Researcher', permissions: 8, users: 45, icon: Users },
              { role: 'Viewer', permissions: 3, users: 120, icon: Eye },
            ].map((role, index) => (
              <motion.div
                key={role.role}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect rounded-2xl p-6 card-hover"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-hydrogen-500 rounded-xl flex items-center justify-center mb-4">
                  <role.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-display font-bold mb-2 text-slate-800">
                  {role.role}
                </h3>
                <div className="space-y-2 text-sm text-slate-600">
                  <div>{role.permissions} permissions</div>
                  <div>{role.users} users</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  )
}

