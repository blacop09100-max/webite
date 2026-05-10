'use client'

import { useState, useCallback, useEffect, useMemo } from 'react'
import { useLocalStorage } from '@/hooks/use-local-storage'
import { Header } from '@/components/header'
import { QuickStats } from '@/components/quick-stats'
import { WeekGrid } from '@/components/week-grid'
import { HabitTracker } from '@/components/habit-tracker'
import { StudyLog } from '@/components/study-log'
import { Analytics } from '@/components/analytics'
import { ClearModal } from '@/components/clear-modal'
import { SaveToast } from '@/components/save-toast'
import { getWeekDates, navigateWeek, createEmptyWeekData, formatWeekRange } from '@/lib/date-utils'
import type { WeekData, Habit, StudyLogEntry, Task, DayOfWeek } from '@/lib/types'
import { DAYS_OF_WEEK } from '@/lib/types'

// Generate unique IDs
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

// Default habits for new users
const DEFAULT_HABITS: Habit[] = [
  { id: generateId(), name: 'Read 20 pages', completedDays: [], createdAt: new Date().toISOString() },
  { id: generateId(), name: 'Drink 2L water', completedDays: [], createdAt: new Date().toISOString() },
  { id: generateId(), name: 'Study 1 hour', completedDays: [], createdAt: new Date().toISOString() },
]

export default function StudyHubPage() {
  // State
  const [currentDate, setCurrentDate] = useState(() => new Date())
  const [weekStart, setWeekStart] = useState<Date | null>(null)
  const [weekEnd, setWeekEnd] = useState<Date | null>(null)
  const [showClearModal, setShowClearModal] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [toastType, setToastType] = useState<'success' | 'error'>('success')

  // Local Storage
  const [weekData, setWeekData, isWeekLoaded] = useLocalStorage<WeekData>(
    'studyhub-week',
    createEmptyWeekData(new Date())
  )
  const [habits, setHabits, isHabitsLoaded] = useLocalStorage<Habit[]>('studyhub-habits', DEFAULT_HABITS)
  const [studyLogs, setStudyLogs, isLogsLoaded] = useLocalStorage<StudyLogEntry[]>('studyhub-logs', [])

  // Initialize week dates
  useEffect(() => {
    const { start, end } = getWeekDates(currentDate)
    setWeekStart(start)
    setWeekEnd(end)
  }, [currentDate])

  // Calculate stats
  const stats = useMemo(() => {
    let totalTasks = 0
    let completedTasks = 0

    DAYS_OF_WEEK.forEach(day => {
      const dayTasks = weekData.days[day]?.tasks || []
      totalTasks += dayTasks.length
      completedTasks += dayTasks.filter(t => t.completed).length
    })

    const overallProgress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

    // Count habit completions for current week
    const weekStartStr = weekData.startDate?.split('T')[0] || ''
    const habitsCompleted = habits.reduce((acc, habit) => {
      return acc + habit.completedDays.filter(d => d.startsWith(weekStartStr)).length
    }, 0)

    return {
      totalTasks,
      completedTasks,
      overallProgress,
      habitsCompleted,
    }
  }, [weekData, habits])

  // Weekly data for charts
  const weeklyChartData = useMemo(() => {
    return DAYS_OF_WEEK.map(day => {
      const dayTasks = weekData.days[day]?.tasks || []
      return {
        day: day.charAt(0).toUpperCase() + day.slice(1, 3),
        tasks: dayTasks.length,
        completed: dayTasks.filter(t => t.completed).length,
      }
    })
  }, [weekData])

  // Navigation handlers
  const handlePrevWeek = useCallback(() => {
    if (weekStart) {
      const newStart = navigateWeek(weekStart, 'prev')
      setCurrentDate(newStart)
      setWeekData(createEmptyWeekData(newStart))
    }
  }, [weekStart, setWeekData])

  const handleNextWeek = useCallback(() => {
    if (weekStart) {
      const newStart = navigateWeek(weekStart, 'next')
      setCurrentDate(newStart)
      setWeekData(createEmptyWeekData(newStart))
    }
  }, [weekStart, setWeekData])

  const handleToday = useCallback(() => {
    const today = new Date()
    setCurrentDate(today)
    
    // Check if current week data matches today's week
    const { start } = getWeekDates(today)
    const currentWeekStart = weekData.startDate ? new Date(weekData.startDate) : null
    
    if (!currentWeekStart || start.getTime() !== currentWeekStart.getTime()) {
      setWeekData(createEmptyWeekData(today))
    }
  }, [weekData.startDate, setWeekData])

  // Task handlers
  const handleAddTask = useCallback((day: DayOfWeek, text: string, time?: string) => {
    const newTask: Task = {
      id: generateId(),
      text,
      completed: false,
      time,
      createdAt: new Date().toISOString(),
    }

    setWeekData(prev => ({
      ...prev,
      days: {
        ...prev.days,
        [day]: {
          ...prev.days[day],
          tasks: [...(prev.days[day]?.tasks || []), newTask],
        },
      },
    }))
  }, [setWeekData])

  const handleToggleTask = useCallback((day: DayOfWeek, taskId: string) => {
    setWeekData(prev => ({
      ...prev,
      days: {
        ...prev.days,
        [day]: {
          ...prev.days[day],
          tasks: prev.days[day]?.tasks.map(task =>
            task.id === taskId ? { ...task, completed: !task.completed } : task
          ) || [],
        },
      },
    }))
  }, [setWeekData])

  const handleDeleteTask = useCallback((day: DayOfWeek, taskId: string) => {
    setWeekData(prev => ({
      ...prev,
      days: {
        ...prev.days,
        [day]: {
          ...prev.days[day],
          tasks: prev.days[day]?.tasks.filter(task => task.id !== taskId) || [],
        },
      },
    }))
  }, [setWeekData])

  // Quick stats handlers
  const handleFocusChange = useCallback((value: string) => {
    setWeekData(prev => ({ ...prev, weeklyFocus: value }))
  }, [setWeekData])

  const handleRewardChange = useCallback((value: string) => {
    setWeekData(prev => ({ ...prev, reward: value }))
  }, [setWeekData])

  const handleAffirmationChange = useCallback((value: string) => {
    setWeekData(prev => ({ ...prev, affirmation: value }))
  }, [setWeekData])

  // Habit handlers
  const handleAddHabit = useCallback((name: string) => {
    const newHabit: Habit = {
      id: generateId(),
      name,
      completedDays: [],
      createdAt: new Date().toISOString(),
    }
    setHabits(prev => [...prev, newHabit])
  }, [setHabits])

  const handleToggleHabit = useCallback((habitId: string, day: string) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id !== habitId) return habit
      
      const isCompleted = habit.completedDays.includes(day)
      return {
        ...habit,
        completedDays: isCompleted
          ? habit.completedDays.filter(d => d !== day)
          : [...habit.completedDays, day],
      }
    }))
  }, [setHabits])

  const handleDeleteHabit = useCallback((habitId: string) => {
    setHabits(prev => prev.filter(h => h.id !== habitId))
  }, [setHabits])

  // Study log handlers
  const handleAddStudyLog = useCallback((content: string) => {
    const newEntry: StudyLogEntry = {
      id: generateId(),
      content,
      date: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    }
    setStudyLogs(prev => [newEntry, ...prev])
  }, [setStudyLogs])

  const handleDeleteStudyLog = useCallback((entryId: string) => {
    setStudyLogs(prev => prev.filter(e => e.id !== entryId))
  }, [setStudyLogs])

  // Save & Clear handlers
  const handleSave = useCallback(() => {
    // Data is auto-saved to localStorage, but this provides user feedback
    setToastMessage('Your progress has been saved!')
    setToastType('success')
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }, [])

  const handleClear = useCallback(() => {
    setShowClearModal(true)
  }, [])

  const handleConfirmClear = useCallback(() => {
    if (weekStart) {
      setWeekData(createEmptyWeekData(weekStart))
    }
    setHabits(DEFAULT_HABITS)
    setStudyLogs([])
    setToastMessage('All data has been cleared!')
    setToastType('success')
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }, [weekStart, setWeekData, setHabits, setStudyLogs])

  // Loading state
  if (!isWeekLoaded || !isHabitsLoaded || !isLogsLoaded || !weekStart || !weekEnd) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="glass-card rounded-2xl p-8 flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground">Loading your study hub...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
      <Header
        weekStart={weekStart}
        weekEnd={weekEnd}
        onPrevWeek={handlePrevWeek}
        onNextWeek={handleNextWeek}
        onToday={handleToday}
        onSave={handleSave}
        onClear={handleClear}
        selectedDate={currentDate}
        onDateSelect={setCurrentDate}
      />

      <QuickStats
        weeklyFocus={weekData.weeklyFocus}
        reward={weekData.reward}
        affirmation={weekData.affirmation}
        overallProgress={stats.overallProgress}
        totalTasks={stats.totalTasks}
        completedTasks={stats.completedTasks}
        onFocusChange={handleFocusChange}
        onRewardChange={handleRewardChange}
        onAffirmationChange={handleAffirmationChange}
      />

      <WeekGrid
        weekData={weekData}
        weekStart={weekStart}
        onAddTask={handleAddTask}
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
      />

      <HabitTracker
        habits={habits}
        onAddHabit={handleAddHabit}
        onToggleHabit={handleToggleHabit}
        onDeleteHabit={handleDeleteHabit}
        weekStartDate={weekData.startDate}
      />

      <StudyLog
        entries={studyLogs}
        onAddEntry={handleAddStudyLog}
        onDeleteEntry={handleDeleteStudyLog}
      />

      <Analytics
        totalTasks={stats.totalTasks}
        completedTasks={stats.completedTasks}
        totalHabits={habits.length}
        habitsCompleted={stats.habitsCompleted}
        studyLogCount={studyLogs.length}
        weeklyData={weeklyChartData}
      />

      <ClearModal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        onConfirm={handleConfirmClear}
      />

      <SaveToast
        isVisible={showToast}
        message={toastMessage}
        type={toastType}
        onClose={() => setShowToast(false)}
      />
    </main>
  )
}
