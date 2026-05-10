'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Plus, Trash2, Calendar, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { format, parseISO } from 'date-fns'
import type { StudyLogEntry } from '@/lib/types'

interface StudyLogProps {
  entries: StudyLogEntry[]
  onAddEntry: (content: string) => void
  onDeleteEntry: (entryId: string) => void
}

export function StudyLog({
  entries,
  onAddEntry,
  onDeleteEntry,
}: StudyLogProps) {
  const [newContent, setNewContent] = useState('')

  const handleAddEntry = () => {
    if (newContent.trim()) {
      onAddEntry(newContent.trim())
      setNewContent('')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleAddEntry()
    }
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass-card rounded-xl p-4 md:p-6 mb-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-gradient-to-r from-amber-500/20 to-orange-500/20">
            <BookOpen className="w-5 h-5 text-amber-400" />
          </div>
          <h2 className="text-lg font-bold uppercase tracking-wider">Study Log</h2>
        </div>
        <span className="text-xs font-medium text-muted-foreground bg-muted/50 px-2 py-1 rounded-full">
          {entries.length} entries
        </span>
      </div>

      {/* Add Entry Input */}
      <div className="flex items-start gap-3 mb-6">
        <textarea
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="What did you study? What did you learn? Wins, blockers, ideas..."
          rows={2}
          className="flex-1 glass-input rounded-lg px-4 py-3 text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
        />
        <Button
          onClick={handleAddEntry}
          className="bg-gradient-to-r from-amber-500 to-orange-500 hover:opacity-90 text-white font-semibold gap-2 h-auto py-3"
        >
          <Plus className="w-4 h-4" />
          LOG
        </Button>
      </div>

      {/* Entries List */}
      <div className="space-y-3 max-h-[400px] overflow-y-auto">
        <AnimatePresence>
          {entries.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8 text-muted-foreground"
            >
              <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm">No entries this week. Log your first study session!</p>
            </motion.div>
          ) : (
            entries.map((entry, index) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                className="group glass-input rounded-lg p-4 hover:border-amber-500/30 transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p className="text-sm text-foreground leading-relaxed">{entry.content}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {format(parseISO(entry.date), 'MMM dd, yyyy')}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {format(parseISO(entry.createdAt), 'HH:mm')}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => onDeleteEntry(entry.id)}
                    className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-destructive/20 rounded transition-all"
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  )
}
