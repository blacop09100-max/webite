'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Check, X } from 'lucide-react'

interface SaveToastProps {
  isVisible: boolean
  message?: string
  type?: 'success' | 'error'
  onClose: () => void
}

export function SaveToast({
  isVisible,
  message = 'Your progress has been saved!',
  type = 'success',
  onClose,
}: SaveToastProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 50, x: '-50%' }}
          className="fixed bottom-6 left-1/2 z-50"
        >
          <div
            className={`glass-card rounded-xl px-4 py-3 flex items-center gap-3 shadow-2xl ${
              type === 'success' ? 'border-emerald-500/50' : 'border-destructive/50'
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center ${
                type === 'success' ? 'bg-emerald-500/20' : 'bg-destructive/20'
              }`}
            >
              {type === 'success' ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <X className="w-4 h-4 text-destructive" />
              )}
            </div>
            <span className="text-sm font-medium text-foreground">{message}</span>
            <button
              onClick={onClose}
              className="p-1 hover:bg-muted rounded transition-colors"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
