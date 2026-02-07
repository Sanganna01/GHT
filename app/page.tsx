'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Database, Shield, BarChart3, Lock, Globe, TrendingUp, Users } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-hydrogen-500/10" />
        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-6xl md:text-7xl font-display font-bold mb-6 text-gradient"
            >
              Hydrogen Data
              <br />
              Governance Platform
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl md:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto"
            >
              Empowering hydrogen research with secure, compliant, and accessible data governance
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex gap-4 justify-center flex-wrap"
            >
              <Link
                href="/dashboard"
                className="px-8 py-4 bg-gradient-to-r from-primary-600 to-hydrogen-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                Explore Dashboard
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/datasets"
                className="px-8 py-4 glass-effect text-primary-700 rounded-full font-semibold hover:bg-white transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                Browse Datasets
                <Database className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-gradient">
              Comprehensive Data Solutions
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Everything you need for effective hydrogen research data management
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-effect rounded-2xl p-8 card-hover"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-hydrogen-500 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-3 text-slate-800">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary-50 to-hydrogen-50">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-display font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

const features = [
  {
    icon: Database,
    title: 'Open Datasets',
    description: 'Access comprehensive hydrogen research datasets with advanced search, filtering, and visualization capabilities.',
  },
  {
    icon: Shield,
    title: 'Data Governance',
    description: 'Implement robust data governance policies with automated compliance tracking and quality assurance.',
  },
  {
    icon: Lock,
    title: 'Privacy Controls',
    description: 'Advanced privacy management with granular access controls, encryption, and audit trails.',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Real-time analytics and insights with interactive visualizations and customizable reports.',
  },
  {
    icon: Globe,
    title: 'Global Standards',
    description: 'Compliance with international data standards and regulations for hydrogen research.',
  },
  {
    icon: TrendingUp,
    title: 'Data Quality',
    description: 'Automated data quality metrics, validation, and monitoring to ensure research integrity.',
  },
]

const stats = [
  { value: '500+', label: 'Datasets' },
  { value: '10K+', label: 'Research Papers' },
  { value: '50+', label: 'Institutions' },
  { value: '99.9%', label: 'Uptime' },
]

