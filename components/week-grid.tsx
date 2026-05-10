'use client'

import { motion } from 'framer-motion'
import { DayCard } from './day-card'
import { addDays, isToday } from 'date-fns'
import type { WeekData, Task, DayOfWeek } from '@/lib/types'
import { DAYS_OF_WEEK } from '@/lib/types'

interface WeekGridProps {
  weekData: WeekData
  weekStart: Date
  onAddTask: (day: DayOfWeek, text: string, time?: string) => void
  onToggleTask: (day: DayOfWeek, taskId: string) => void
  onDeleteTask: (day: DayOfWeek, taskId: string) => void
}

export function WeekGrid({
  weekData,
  weekStart,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}: WeekGridProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mb-8"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Mon — Sun</p>
          <h2 className="text-xl font-bold text-foreground">YOUR WEEK</h2>
        </div>
        <p className="text-xs text-muted-foreground uppercase tracking-wider">
          Add tasks. Tick them. Crush the week.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* First 4 days */}
        {DAYS_OF_WEEK.slice(0, 4).map((day, index) => {
          const dayDate = addDays(weekStart, index)
          const dayData = weekData.days[day]
          return (
            <DayCard
              key={day}
              dayName={day}
              date={dayDate}
              tasks={dayData?.tasks || []}
              isToday={isToday(dayDate)}
              onAddTask={(text, time) => onAddTask(day, text, time)}
              onToggleTask={(taskId) => onToggleTask(day, taskId)}
              onDeleteTask={(taskId) => onDeleteTask(day, taskId)}
            />
          )
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 lg:max-w-[calc(75%-0.5rem)]">
        {/* Last 3 days */}
        {DAYS_OF_WEEK.slice(4).map((day, index) => {
          const dayDate = addDays(weekStart, index + 4)
          const dayData = weekData.days[day]
          return (
            <DayCard
              key={day}
              dayName={day}
              date={dayDate}
              tasks={dayData?.tasks || []}
              isToday={isToday(dayDate)}
              onAddTask={(text, time) => onAddTask(day, text, time)}
              onToggleTask={(taskId) => onToggleTask(day, taskId)}
              onDeleteTask={(taskId) => onDeleteTask(day, taskId)}
            />
          )
        })}
      </div>
    </motion.section>
  )
}
