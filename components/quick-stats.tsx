'use client'

import { motion } from 'framer-motion'
import { Target, Trophy, Sparkles, TrendingUp } from 'lucide-react'
import { ProgressRing } from './progress-ring'

interface QuickStatsProps {
  weeklyFocus: string
  reward: string
  affirmation: string
  overallProgress: number
  totalTasks: number
  completedTasks: number
  onFocusChange: (value: string) => void
  onRewardChange: (value: string) => void
  onAffirmationChange: (value: string) => void
}

export function QuickStats({
  weeklyFocus,
  reward,
  affirmation,
  overallProgress,
  totalTasks,
  completedTasks,
  onFocusChange,
  onRewardChange,
  onAffirmationChange,
}: QuickStatsProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
    >
      {/* Weekly Focus */}
      <motion.div variants={item} className="glass-card rounded-xl p-4 hover:border-primary/50 transition-all">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-primary/20">
            <Target className="w-4 h-4 text-primary" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Weekly Focus</span>
        </div>
        <textarea
          value={weeklyFocus}
          onChange={(e) => onFocusChange(e.target.value)}
          placeholder="What's the one big thing this week?"
          className="w-full bg-transparent border-none resize-none text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-0 min-h-[60px]"
        />
      </motion.div>

      {/* Reward */}
      <motion.div variants={item} className="glass-card rounded-xl p-4 hover:border-accent/50 transition-all">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-accent/20">
            <Trophy className="w-4 h-4 text-accent" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Reward if You Win</span>
        </div>
        <textarea
          value={reward}
          onChange={(e) => onRewardChange(e.target.value)}
          placeholder="Treat yourself to..."
          className="w-full bg-transparent border-none resize-none text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-0 min-h-[60px]"
        />
      </motion.div>

      {/* Affirmation */}
      <motion.div variants={item} className="glass-card rounded-xl p-4 hover:border-emerald-500/50 transition-all">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-emerald-500/20">
            <Sparkles className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Affirmation</span>
        </div>
        <textarea
          value={affirmation}
          onChange={(e) => onAffirmationChange(e.target.value)}
          placeholder="Your motivational mantra..."
          className="w-full bg-transparent border-none resize-none text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-0 min-h-[60px]"
        />
      </motion.div>

      {/* Overall Progress */}
      <motion.div variants={item} className="glass-card rounded-xl p-4 relative overflow-hidden">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-gradient-to-r from-primary/20 to-accent/20">
            <TrendingUp className="w-4 h-4 text-primary" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Overall Progress</span>
          <span className="ml-auto text-xs font-bold text-foreground bg-primary/20 px-2 py-0.5 rounded-full">
            {completedTasks}/{totalTasks} Done
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {overallProgress}%
            </div>
            <div className="text-xs text-muted-foreground mt-1">Week Progress</div>
          </div>
          <ProgressRing progress={overallProgress} size={70} strokeWidth={6} />
        </div>
        {/* Decorative glow */}
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl" />
      </motion.div>
    </motion.div>
  )
}
