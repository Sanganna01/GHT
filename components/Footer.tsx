'use client'

import { Database, Github, Mail, Linkedin } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 to-slate-800 text-white mt-20">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-hydrogen-600 rounded-xl flex items-center justify-center">
                <Database className="w-6 h-6 text-white" />
              </div>
              <span className="font-display font-bold text-xl">Hydrogen Data</span>
            </div>
            <p className="text-slate-400 text-sm">
              Empowering hydrogen research with secure, compliant, and accessible data governance.
            </p>
          </div>

          <div>
            <h3 className="font-display font-bold mb-4">Platform</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
              <li><Link href="/datasets" className="hover:text-white transition-colors">Datasets</Link></li>
              <li><Link href="/governance" className="hover:text-white transition-colors">Governance</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/analytics" className="hover:text-white transition-colors">Analytics</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:info@hydrogendata.org" className="hover:text-white transition-colors">
                  info@hydrogendata.org
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Github className="w-4 h-4" />
                <a href="#" className="hover:text-white transition-colors">GitHub</a>
              </li>
              <li className="flex items-center gap-2">
                <Linkedin className="w-4 h-4" />
                <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 text-center text-sm text-slate-400">
          <p>&copy; 2024 Hydrogen Data Governance Platform. All rights reserved.</p>
          <p className="mt-2">Built for Green and Hydrogen Technology Course</p>
        </div>
      </div>
    </footer>
  )
}

