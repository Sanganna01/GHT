'use client'

import { useEffect, useState } from 'react'
import { MessageCircle, X } from 'lucide-react'

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div className="glass-effect w-[min(90vw,380px)] h-[min(80vh,600px)] rounded-2xl shadow-2xl border border-white/40 animate-slide-up overflow-hidden flex flex-col" style={{ pointerEvents: 'auto' }}>
          <div className="flex items-center justify-between px-4 py-3 bg-white/80 border-b border-white/50 backdrop-blur flex-shrink-0" style={{ pointerEvents: 'auto' }}>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-slate-800">Need help?</span>
              <span className="text-xs text-slate-500">Chat with our assistant</span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="p-2 rounded-full hover:bg-slate-100 transition z-10"
              style={{ pointerEvents: 'auto' }}
            >
              <X className="w-4 h-4 text-slate-600" />
            </button>
          </div>
          <div className="flex-1 min-h-0" style={{ pointerEvents: 'auto', position: 'relative' }}>
            <iframe
              src="https://www.chatbase.co/chatbot-iframe/4oxqbVPFYyLB6s0AtYxtk"
              title="Hydrogen platform assistant"
              className="w-full h-full border-0"
              allow="microphone; camera; geolocation"
              allowFullScreen={false}
              style={{ 
                pointerEvents: 'auto',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                width: '100%',
                height: '100%'
              }}
            />
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Minimize chat' : 'Open chat'}
        className="flex items-center gap-2 px-4 py-3 rounded-full shadow-lg bg-gradient-to-r from-primary-500 to-hydrogen-500 text-white font-semibold hover:shadow-xl transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-400"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">{isOpen ? 'Close chat' : 'Chat with us'}</span>
      </button>
    </div>
  )
}

