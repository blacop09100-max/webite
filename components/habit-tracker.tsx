'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Plus, Trash2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Habit, DayOfWeek } from '@/lib/types'
import { DAYS_OF_WEEK } from '@/lib/types'

interface HabitTrackerProps {
  habits: Habit[]
  onAddHabit: (name: string) => void
  onToggleHabit: (habitId: string, day: string) => void
  onDeleteHabit: (habitId: string) => void
  weekStartDate: string
}

const DAY_LABELS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']

export function HabitTracker({
  habits,
  onAddHabit,
  onToggleHabit,
  onDeleteHabit,
  weekStartDate,
}: HabitTrackerProps) {
  const [newHabitName, setNewHabitName] = useState('')

  const handleAddHabit = () => {
    if (newHabitName.trim()) {
      onAddHabit(newHabitName.trim())
      setNewHabitName('')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAddHabit()
    }
  }

  const getHabitProgress = (habit: Habit) => {
    const completedDays = habit.completedDays.filter(d => d.startsWith(weekStartDate.split('T')[0])).length
    return Math.round((completedDays / 7) * 100)
  }

  const isDayCompleted = (habit: Habit, dayIndex: number) => {
    const dateKey = `${weekStartDate.split('T')[0]}-${dayIndex}`
    return habit.completedDays.includes(dateKey)
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-card rounded-xl p-4 md:p-6 mb-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-lg bg-gradient-to-r from-primary/20 to-accent/20">
          <CheckCircle2 className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-lg font-bold uppercase tracking-wider">Habit Tracker</h2>
      </div>

      {/* Add Habit Input */}
      <div className="flex items-center gap-3 mb-6">
        <input
          type="text"
          value={newHabitName}
          onChange={(e) => setNewHabitName(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a habit (e.g., Sleep by 11pm)"
          className="flex-1 glass-input rounded-lg px-4 py-2.5 text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        <Button
          onClick={handleAddHabit}
          className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-semibold gap-2"
        >
          <Plus className="w-4 h-4" />
          ADD
        </Button>
      </div>

      {/* Habits Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground pb-3 pr-4">
                Habit
              </th>
              {DAY_LABELS.map((day) => (
                <th key={day} className="text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground pb-3 px-2">
                  {day}
                </th>
              ))}
              <th className="text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground pb-3 px-2">
                Progress
              </th>
              <th className="w-10"></th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {habits.length === 0 ? (
                <tr>
                  <td colSpan={10} className="text-center py-8">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <Sparkles className="w-8 h-8 opacity-50" />
                      <p className="text-sm">No habits yet. Add one to start tracking!</p>
                    </div>
                  </td>
                </tr>
              ) : (
                habits.map((habit) => (
                  <motion.tr
                    key={habit.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="border-b border-border/30 group"
                  >
                    <td className="py-3 pr-4">
                      <span className="text-sm font-medium">{habit.name}</span>
                    </td>
                    {DAYS_OF_WEEK.map((_, index) => {
                      const isCompleted = isDayCompleted(habit, index)
                      return (
                        <td key={index} className="text-center py-3 px-2">
                          <motion.button
                            onClick={() => onToggleHabit(habit.id, `${weekStartDate.split('T')[0]}-${index}`)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className={`w-6 h-6 rounded-md border-2 transition-all mx-auto flex items-center justify-center ${
                              isCompleted
                                ? 'bg-emerald-500 border-emerald-500'
                                : 'border-muted-foreground/30 hover:border-primary'
                            }`}
                          >
                            {isCompleted && (
                              <motion.svg
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-3 h-3 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </motion.svg>
                            )}
                          </motion.button>
                        </td>
                      )
                    })}
                    <td className="text-center py-3 px-2">
                      <div className="flex items-center gap-2 justify-center">
                        <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${getHabitProgress(habit)}%` }}
                            transition={{ duration: 0.5 }}
                            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                          />
                        </div>
                        <span className="text-xs font-medium text-muted-foreground w-8">
                          {getHabitProgress(habit)}%
                        </span>
                      </div>
                    </td>
                    <td className="py-3">
                      <button
                        onClick={() => onDeleteHabit(habit.id)}
                        className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-destructive/20 rounded transition-all"
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </button>
                    </td>
                  </motion.tr>
                ))
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </motion.section>
  )
}
