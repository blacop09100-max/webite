'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Clock, Check, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProgressRing } from './progress-ring'
import { format } from 'date-fns'
import type { Task, DayOfWeek } from '@/lib/types'
import { DAY_ACCENT_COLORS } from '@/lib/types'

interface DayCardProps {
  dayName: DayOfWeek
  date: Date
  tasks: Task[]
  isToday: boolean
  onAddTask: (text: string, time?: string) => void
  onToggleTask: (taskId: string) => void
  onDeleteTask: (taskId: string) => void
}

const DAY_NAMES: Record<DayOfWeek, string> = {
  monday: 'MONDAY',
  tuesday: 'TUESDAY',
  wednesday: 'WEDNESDAY',
  thursday: 'THURSDAY',
  friday: 'FRIDAY',
  saturday: 'SATURDAY',
  sunday: 'SUNDAY',
}

export function DayCard({
  dayName,
  date,
  tasks,
  isToday,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}: DayCardProps) {
  const [newTaskText, setNewTaskText] = useState('')
  const [newTaskTime, setNewTaskTime] = useState('')
  const [isAdding, setIsAdding] = useState(false)

  const completedCount = tasks.filter(t => t.completed).length
  const totalCount = tasks.length
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

  const handleAddTask = () => {
    if (newTaskText.trim()) {
      onAddTask(newTaskText.trim(), newTaskTime || undefined)
      setNewTaskText('')
      setNewTaskTime('')
      setIsAdding(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleAddTask()
    } else if (e.key === 'Escape') {
      setIsAdding(false)
      setNewTaskText('')
      setNewTaskTime('')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`glass-card rounded-xl overflow-hidden ${isToday ? 'ring-2 ring-primary glow-primary' : ''}`}
    >
      {/* Header */}
      <div className={`bg-gradient-to-r ${DAY_ACCENT_COLORS[dayName]} p-3 flex items-center justify-between`}>
        <div>
          <h3 className="font-bold text-sm text-white tracking-wider">{DAY_NAMES[dayName]}</h3>
          <p className="text-xs text-white/80">{format(date, 'dd.MM.yyyy')}</p>
        </div>
        <ProgressRing 
          progress={progress} 
          size={42} 
          strokeWidth={3} 
          className="text-white" 
          color="stroke-white"
        />
      </div>

      {/* Content */}
      <div className="p-3 space-y-3">
        {/* Add Task Input */}
        <AnimatePresence mode="wait">
          {isAdding ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-2"
            >
              <input
                type="text"
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Add a task..."
                autoFocus
                className="w-full glass-input rounded-lg px-3 py-2 text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <div className="flex items-center gap-2">
                <div className="flex-1 flex items-center gap-2 glass-input rounded-lg px-3 py-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <input
                    type="time"
                    value={newTaskTime}
                    onChange={(e) => setNewTaskTime(e.target.value)}
                    className="bg-transparent text-sm focus:outline-none flex-1"
                  />
                </div>
                <Button
                  size="icon"
                  onClick={handleAddTask}
                  className="h-9 w-9 bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-90"
                >
                  <Check className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => {
                    setIsAdding(false)
                    setNewTaskText('')
                    setNewTaskTime('')
                  }}
                  className="h-9 w-9 hover:bg-destructive/20 hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setIsAdding(true)}
              className="w-full glass-input rounded-lg px-3 py-2 text-sm text-muted-foreground text-left hover:border-primary/50 transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add a task...
            </motion.button>
          )}
        </AnimatePresence>

        {/* Tasks List */}
        <div className="space-y-2 max-h-[200px] overflow-y-auto">
          <AnimatePresence>
            {tasks.length === 0 ? (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs text-muted-foreground text-center py-3 flex items-center justify-center gap-1"
              >
                No tasks yet — go on, add one <span className="text-amber-400">✏️</span>
              </motion.p>
            ) : (
              tasks.map((task) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className={`group flex items-center gap-2 p-2 rounded-lg transition-all ${
                    task.completed ? 'bg-emerald-500/10' : 'glass-input hover:border-primary/30'
                  }`}
                >
                  <button
                    onClick={() => onToggleTask(task.id)}
                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                      task.completed
                        ? 'bg-emerald-500 border-emerald-500'
                        : 'border-muted-foreground/50 hover:border-primary'
                    }`}
                  >
                    {task.completed && <Check className="w-3 h-3 text-white" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm truncate ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                      {task.text}
                    </p>
                    {task.time && (
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {task.time}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => onDeleteTask(task.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-destructive/20 rounded transition-all"
                  >
                    <Trash2 className="w-3 h-3 text-destructive" />
                  </button>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Stats */}
        <div className="pt-2 border-t border-border/50 flex items-center justify-between text-xs">
          <span className="text-emerald-400 font-semibold">DONE {completedCount}</span>
          <span className="text-muted-foreground">LEFT {totalCount - completedCount}</span>
        </div>
      </div>
    </motion.div>
  )
}
