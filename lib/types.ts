export interface Task {
  id: string
  text: string
  completed: boolean
  time?: string
  createdAt: string
}

export interface DayData {
  date: string
  tasks: Task[]
}

export interface WeekData {
  startDate: string
  endDate: string
  days: Record<string, DayData>
  weeklyFocus: string
  reward: string
  affirmation: string
}

export interface Habit {
  id: string
  name: string
  completedDays: string[]
  createdAt: string
}

export interface StudyLogEntry {
  id: string
  content: string
  date: string
  createdAt: string
}

export interface AnalyticsData {
  totalTasks: number
  completedTasks: number
  totalHabits: number
  habitsCompleted: number
  studyHours: number
  streak: number
  weeklyProgress: number[]
}

export interface AppState {
  currentWeek: WeekData
  habits: Habit[]
  studyLogs: StudyLogEntry[]
  analytics: AnalyticsData
}

export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'

export const DAYS_OF_WEEK: DayOfWeek[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']

export const DAY_COLORS: Record<DayOfWeek, string> = {
  monday: 'day-monday',
  tuesday: 'day-tuesday',
  wednesday: 'day-wednesday',
  thursday: 'day-thursday',
  friday: 'day-friday',
  saturday: 'day-saturday',
  sunday: 'day-sunday',
}

export const DAY_ACCENT_COLORS: Record<DayOfWeek, string> = {
  monday: 'from-amber-400 to-yellow-500',
  tuesday: 'from-rose-400 to-red-500',
  wednesday: 'from-cyan-400 to-teal-500',
  thursday: 'from-violet-400 to-purple-500',
  friday: 'from-orange-400 to-amber-500',
  saturday: 'from-emerald-400 to-green-500',
  sunday: 'from-pink-400 to-rose-500',
}
