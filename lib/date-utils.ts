import { format, startOfWeek, endOfWeek, addWeeks, subWeeks, addDays, isToday, isSameDay, parseISO } from 'date-fns'
import type { WeekData, DayData, DayOfWeek, DAYS_OF_WEEK } from './types'

export function getWeekDates(date: Date): { start: Date; end: Date } {
  const start = startOfWeek(date, { weekStartsOn: 1 })
  const end = endOfWeek(date, { weekStartsOn: 1 })
  return { start, end }
}

export function formatWeekRange(start: Date, end: Date): string {
  return `${format(start, 'dd.MM.yyyy')} — ${format(end, 'dd.MM.yyyy')}`
}

export function getWeekDayDate(weekStart: Date, dayIndex: number): Date {
  return addDays(weekStart, dayIndex)
}

export function formatDayDate(date: Date): string {
  return format(date, 'dd.MM.yyyy')
}

export function formatDateForDisplay(date: Date): string {
  return format(date, 'MM/dd/yyyy')
}

export function isTodayDate(date: Date): boolean {
  return isToday(date)
}

export function isSameDayAs(date1: Date, date2: Date): boolean {
  return isSameDay(date1, date2)
}

export function navigateWeek(currentStart: Date, direction: 'next' | 'prev'): Date {
  return direction === 'next' ? addWeeks(currentStart, 1) : subWeeks(currentStart, 1)
}

export function getDayOfWeekFromDate(date: Date): DayOfWeek {
  const dayIndex = (date.getDay() + 6) % 7 // Convert Sunday=0 to Monday=0
  const days: DayOfWeek[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
  return days[dayIndex]
}

export function createEmptyWeekData(startDate: Date): WeekData {
  const { start, end } = getWeekDates(startDate)
  const days: Record<string, DayData> = {}
  const dayNames: DayOfWeek[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
  
  dayNames.forEach((day, index) => {
    const dayDate = addDays(start, index)
    days[day] = {
      date: dayDate.toISOString(),
      tasks: []
    }
  })

  return {
    startDate: start.toISOString(),
    endDate: end.toISOString(),
    days,
    weeklyFocus: '',
    reward: '',
    affirmation: 'Progress, not perfection.'
  }
}

export function parseStoredDate(dateString: string): Date {
  return parseISO(dateString)
}
