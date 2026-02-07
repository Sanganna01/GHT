'use client'

import { motion } from 'framer-motion'
import {
  Lock,
  Eye,
  Shield,
  Key,
  FileCheck,
  AlertCircle,
  CheckCircle,
  UserCheck,
  Database,
  Globe,
} from 'lucide-react'

export default function Privacy() {
  const privacyControls = [
    {
      title: 'Data Encryption',
      status: 'Active',
      description: 'All datasets are encrypted at rest and in transit using AES-256 encryption.',
      icon: Lock,
      level: 'High',
    },
    {
      title: 'Access Logging',
      status: 'Active',
      description: 'Comprehensive audit logs for all data access and modifications.',
      icon: Eye,
      level: 'High',
    },
    {
      title: 'Anonymization',
      status: 'Active',
      description: 'Automatic PII detection and anonymization for sensitive datasets.',
      icon: UserCheck,
      level: 'Medium',
    },
    {
      title: 'Consent Management',
      status: 'Active',
      description: 'Granular consent tracking and management for data usage.',
      icon: FileCheck,
      level: 'High',
    },
  ]

  const complianceStatus = [
    { regulation: 'GDPR', status: 'Compliant', score: 98, icon: Globe },
    { regulation: 'CCPA', status: 'Compliant', score: 95, icon: Shield },
    { regulation: 'HIPAA', status: 'Compliant', score: 92, icon: Lock },
  ]

  const dataRights = [
    {
      right: 'Right to Access',
      description: 'Users can request access to their personal data',
      status: 'Implemented',
    },
    {
      right: 'Right to Rectification',
      description: 'Users can correct inaccurate personal data',
      status: 'Implemented',
    },
    {
      right: 'Right to Erasure',
      description: 'Users can request deletion of their personal data',
      status: 'Implemented',
    },
    {
      right: 'Right to Portability',
      description: 'Users can export their data in machine-readable format',
      status: 'Implemented',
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
            Privacy & Data Protection
          </h1>
          <p className="text-slate-600">Comprehensive privacy controls and data protection measures</p>
        </motion.div>

        {/* Privacy Controls */}
        <div className="mb-8">
          <h2 className="text-2xl font-display font-bold mb-6 text-slate-800">Privacy Controls</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {privacyControls.map((control, index) => (
              <motion.div
                key={control.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect rounded-2xl p-6 card-hover"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-hydrogen-500 rounded-xl flex items-center justify-center">
                    <control.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-semibold">
                      {control.status}
                    </span>
                    <span className={`px-3 py-1 rounded-lg text-sm font-semibold ${
                      control.level === 'High'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {control.level}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-display font-bold mb-2 text-slate-800">
                  {control.title}
                </h3>
                <p className="text-slate-600">{control.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Compliance Status */}
        <div className="mb-8">
          <h2 className="text-2xl font-display font-bold mb-6 text-slate-800">Compliance Status</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {complianceStatus.map((item, index) => (
              <motion.div
                key={item.regulation}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="glass-effect rounded-2xl p-6 card-hover"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-hydrogen-500 rounded-xl flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-bold text-slate-800">
                      {item.regulation}
                    </h3>
                    <p className="text-sm text-green-600 font-semibold">{item.status}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-gradient">{item.score}%</span>
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2 mt-4">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.score}%` }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    className="bg-gradient-to-r from-primary-600 to-hydrogen-600 h-2 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Data Rights */}
        <div>
          <h2 className="text-2xl font-display font-bold mb-6 text-slate-800">Data Subject Rights</h2>
          <div className="glass-effect rounded-2xl p-6">
            <div className="grid md:grid-cols-2 gap-6">
              {dataRights.map((right, index) => (
                <motion.div
                  key={right.right}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl"
                >
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-800 mb-1">{right.right}</h3>
                    <p className="text-sm text-slate-600 mb-2">{right.description}</p>
                    <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-lg font-medium">
                      {right.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Privacy Policy Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 glass-effect rounded-2xl p-6"
        >
          <h2 className="text-2xl font-display font-bold mb-4 text-slate-800">Privacy Policy Summary</h2>
          <div className="space-y-4 text-slate-600">
            <p>
              Our platform is committed to protecting the privacy and security of all research data and user information.
              We implement industry-leading security measures and comply with international data protection regulations.
            </p>
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <div className="flex items-start gap-3">
                <Database className="w-5 h-5 text-primary-600 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-slate-800 mb-1">Data Minimization</div>
                  <div className="text-sm">We collect only the minimum data necessary for research purposes.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-hydrogen-600 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-slate-800 mb-1">Purpose Limitation</div>
                  <div className="text-sm">Data is used only for specified research and governance purposes.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Key className="w-5 h-5 text-primary-600 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-slate-800 mb-1">Access Control</div>
                  <div className="text-sm">Strict role-based access controls ensure data security.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FileCheck className="w-5 h-5 text-hydrogen-600 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-slate-800 mb-1">Regular Audits</div>
                  <div className="text-sm">Continuous monitoring and regular security audits.</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

