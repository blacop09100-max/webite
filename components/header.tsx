'use client'

import { motion } from 'framer-motion'
import { Calendar, ChevronLeft, ChevronRight, Save, Trash2, Sparkles, Brain, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'
import { formatWeekRange } from '@/lib/date-utils'

interface HeaderProps {
  weekStart: Date
  weekEnd: Date
  onPrevWeek: () => void
  onNextWeek: () => void
  onToday: () => void
  onSave: () => void
  onClear: () => void
  selectedDate: Date
  onDateSelect: (date: Date) => void
}

export function Header({
  weekStart,
  weekEnd,
  onPrevWeek,
  onNextWeek,
  onToday,
  onSave,
  onClear,
}: HeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card rounded-2xl p-4 md:p-6 mb-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <motion.div
            className="relative"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent flex items-center justify-center"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Zap className="w-2.5 h-2.5 text-background" />
            </motion.div>
          </motion.div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              AI-Powered Study Planner
            </p>
            <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              JEE StudyHub
            </h1>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          {/* Week Navigator */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onPrevWeek}
              className="h-9 w-9 hover:bg-primary/20 hover:text-primary transition-all"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <motion.div
              className="glass-input rounded-lg px-4 py-2 flex items-center gap-2 min-w-[200px] justify-center"
              whileHover={{ scale: 1.02 }}
            >
              <Calendar className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">
                {formatWeekRange(weekStart, weekEnd)}
              </span>
            </motion.div>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={onNextWeek}
              className="h-9 w-9 hover:bg-primary/20 hover:text-primary transition-all"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Date Picker */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>{format(new Date(), 'MM/dd/yyyy')}</span>
            <Calendar className="h-4 w-4" />
          </div>

          {/* Today Button */}
          <Button
            onClick={onToday}
            className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-semibold px-4 glow-primary transition-all"
          >
            TODAY
          </Button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <Button
            onClick={onSave}
            className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-90 text-white font-semibold gap-2 glow-success"
          >
            <Save className="h-4 w-4" />
            SAVE
          </Button>
          <Button
            onClick={onClear}
            variant="outline"
            className="border-destructive/50 text-destructive hover:bg-destructive/10 font-semibold gap-2"
          >
            <Trash2 className="h-4 w-4" />
            CLEAR
          </Button>
        </div>
      </div>
    </motion.header>
  )
}
