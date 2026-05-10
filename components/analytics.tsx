'use client'

import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Flame, Target, Brain, Zap, Award } from 'lucide-react'
import { ProgressRing } from './progress-ring'

interface AnalyticsProps {
  totalTasks: number
  completedTasks: number
  totalHabits: number
  habitsCompleted: number
  studyLogCount: number
  weeklyData: Array<{ day: string; tasks: number; completed: number }>
}

export function Analytics({
  totalTasks,
  completedTasks,
  totalHabits,
  habitsCompleted,
  studyLogCount,
  weeklyData,
}: AnalyticsProps) {
  const taskCompletion = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
  const habitCompletion = totalHabits > 0 ? Math.round((habitsCompleted / (totalHabits * 7)) * 100) : 0

  const pieData = [
    { name: 'Completed', value: completedTasks, color: '#10b981' },
    { name: 'Remaining', value: totalTasks - completedTasks, color: '#374151' },
  ]

  const stats = [
    {
      icon: Target,
      label: 'Tasks Completed',
      value: `${completedTasks}/${totalTasks}`,
      progress: taskCompletion,
      color: 'from-emerald-500 to-teal-500',
      iconColor: 'text-emerald-400',
    },
    {
      icon: Flame,
      label: 'Habit Streak',
      value: `${habitsCompleted} days`,
      progress: habitCompletion,
      color: 'from-orange-500 to-red-500',
      iconColor: 'text-orange-400',
    },
    {
      icon: Brain,
      label: 'Study Sessions',
      value: studyLogCount.toString(),
      progress: Math.min(studyLogCount * 15, 100),
      color: 'from-violet-500 to-purple-500',
      iconColor: 'text-violet-400',
    },
    {
      icon: Award,
      label: 'Weekly Score',
      value: `${Math.round((taskCompletion + habitCompletion) / 2)}%`,
      progress: Math.round((taskCompletion + habitCompletion) / 2),
      color: 'from-amber-500 to-yellow-500',
      iconColor: 'text-amber-400',
    },
  ]

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-lg bg-gradient-to-r from-primary/20 to-accent/20">
          <TrendingUp className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-lg font-bold uppercase tracking-wider">Analytics Dashboard</h2>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
            className="glass-card rounded-xl p-4 relative overflow-hidden group hover:border-primary/50 transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2 rounded-lg bg-gradient-to-r ${stat.color} bg-opacity-20`}>
                <stat.icon className={`w-4 h-4 ${stat.iconColor}`} />
              </div>
              <ProgressRing progress={stat.progress} size={40} strokeWidth={3} />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</div>
            <div className={`absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r ${stat.color} opacity-50`} />
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Progress Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-xl p-4 md:p-6"
        >
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Weekly Task Progress</h3>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: '#6b7280', fontSize: 11 }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: '#6b7280', fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.9)',
                    border: '1px solid rgba(139, 92, 246, 0.3)',
                    borderRadius: '8px',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
                  }}
                  labelStyle={{ color: '#f3f4f6' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="tasks" 
                  stroke="#8b5cf6" 
                  fill="url(#colorTasks)" 
                  strokeWidth={2}
                  name="Total Tasks"
                />
                <Area 
                  type="monotone" 
                  dataKey="completed" 
                  stroke="#10b981" 
                  fill="url(#colorCompleted)" 
                  strokeWidth={2}
                  name="Completed"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Task Distribution Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="glass-card rounded-xl p-4 md:p-6"
        >
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Task Distribution</h3>
          <div className="h-[200px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.9)',
                    border: '1px solid rgba(139, 92, 246, 0.3)',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-6 mt-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs text-muted-foreground">Completed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-600" />
              <span className="text-xs text-muted-foreground">Remaining</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Daily Breakdown */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="glass-card rounded-xl p-4 md:p-6"
      >
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Daily Task Breakdown</h3>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData} barGap={8}>
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: '#6b7280', fontSize: 11 }}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: '#6b7280', fontSize: 11 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(17, 24, 39, 0.9)',
                  border: '1px solid rgba(139, 92, 246, 0.3)',
                  borderRadius: '8px',
                }}
                cursor={{ fill: 'rgba(139, 92, 246, 0.1)' }}
              />
              <Bar 
                dataKey="tasks" 
                fill="#4c1d95" 
                radius={[4, 4, 0, 0]}
                name="Total Tasks"
              />
              <Bar 
                dataKey="completed" 
                fill="#10b981" 
                radius={[4, 4, 0, 0]}
                name="Completed"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Motivational Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center py-6"
      >
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Zap className="w-4 h-4 text-primary" />
          <p className="text-sm">Built for students, by overthinkers • Data lives in your browser</p>
        </div>
      </motion.div>
    </motion.section>
  )
}
