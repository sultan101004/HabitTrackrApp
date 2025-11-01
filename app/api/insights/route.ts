import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { getGoalModel } from '@/lib/models/Goal'
import { getHabitModel } from '@/lib/models/Habit'
import dbConnect from '@/lib/db'

export async function GET() {
  try {
    const user = await getCurrentUser()
    if (!user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    await dbConnect()
    const Goal = await getGoalModel()
    const Habit = await getHabitModel()

    const [goals, habits] = await Promise.all([
      Goal.find({ userId: user.id }),
      Habit.find({ userId: user.id }),
    ])

    const today = new Date().toISOString().split('T')[0]
    const completedToday = habits.filter(h => h.completedDates.includes(today)).length
    const totalHabits = habits.length
    const totalGoals = goals.length
    const activeGoals = goals.filter(g => g.progress < (g.target || 100)).length
    const completedGoals = goals.filter(g => g.progress >= (g.target || 100)).length
    const longestStreak = Math.max(...habits.map(h => h.streak), 0)
    const avgStreak = habits.length > 0
      ? Math.round(habits.reduce((sum, h) => sum + h.streak, 0) / habits.length)
      : 0

    // Generate AI insights based on user data
    const insights: string[] = []

    // Habit completion insights
    if (totalHabits === 0) {
      insights.push("Start building better habits! Create your first habit to begin your journey.")
    } else if (completedToday === totalHabits && totalHabits > 0) {
      insights.push(`🎉 Outstanding! You've completed all ${totalHabits} habit${totalHabits > 1 ? 's' : ''} today! Keep this momentum going!`)
    } else if (completedToday > 0) {
      insights.push(`Great progress! You've completed ${completedToday} of ${totalHabits} habit${totalHabits > 1 ? 's' : ''} today. ${totalHabits - completedToday} more to go!`)
    } else {
      insights.push(`Start your day strong! Complete your first habit to build momentum.`)
    }

    // Goal insights
    if (totalGoals === 0) {
      insights.push("Set your first goal to start tracking meaningful progress towards your aspirations.")
    } else if (completedGoals > 0) {
      insights.push(`Congratulations! You've completed ${completedGoals} goal${completedGoals > 1 ? 's' : ''}! ${activeGoals > 0 ? `Keep pushing forward on ${activeGoals} active goal${activeGoals > 1 ? 's' : ''}!` : 'Set new goals to continue growing!'}`)
    } else if (activeGoals > 0) {
      insights.push(`You're making progress on ${activeGoals} goal${activeGoals > 1 ? 's' : ''}! Consistency is the key to achieving them.`)
    }

    // Streak insights
    if (longestStreak >= 30) {
      insights.push(`🔥 Incredible! You have a ${longestStreak}-day streak! This level of consistency is exceptional.`)
    } else if (longestStreak >= 7) {
      insights.push(`🔥 Amazing! Your ${longestStreak}-day streak shows real dedication. Keep it up!`)
    } else if (longestStreak > 0) {
      insights.push(`You're building a ${longestStreak}-day streak! Stay consistent to reach new milestones.`)
    } else if (avgStreak > 0) {
      insights.push(`Your average streak is ${avgStreak} days. Aim for consistency to build longer streaks!`)
    }

    // Progress insights
    const goalProgress = goals.length > 0
      ? Math.round(goals.reduce((sum, g) => sum + (g.progress / (g.target || 100)), 0) / goals.length * 100)
      : 0
    
    if (goalProgress > 75 && activeGoals > 0) {
      insights.push(`You're ${goalProgress}% toward your goals! You're so close to completion.`)
    } else if (goalProgress > 50) {
      insights.push(`You're over halfway to your goals! Keep up the excellent work.`)
    }

    // Weekly completion rate
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    const weekDates = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(weekAgo)
      date.setDate(date.getDate() + i)
      return date.toISOString().split('T')[0]
    })
    
    const weekCompletions = habits.reduce((sum, habit) => {
      return sum + habit.completedDates.filter((d: string) => weekDates.includes(d)).length
    }, 0)
    const maxWeekCompletions = totalHabits * 7
    const weekRate = maxWeekCompletions > 0 ? Math.round((weekCompletions / maxWeekCompletions) * 100) : 0

    if (weekRate >= 80) {
      insights.push(`This week you achieved ${weekRate}% completion rate! You're on fire! 🔥`)
    } else if (weekRate >= 50) {
      insights.push(`This week you're at ${weekRate}% completion. Good progress, aim for consistency!`)
    }

    // If no specific insights, add motivational message
    if (insights.length === 0) {
      insights.push("Small daily actions lead to big achievements. Start tracking your progress today!")
    }

    // Optionally call external AI API if configured
    const aiApiKey = process.env.OPENAI_API_KEY
    let enhancedInsights = insights

    if (aiApiKey && insights.length > 0) {
      try {
        // Call OpenAI for enhanced insights (optional)
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${aiApiKey}`,
          },
          body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'system',
                content: 'You are a motivational personal development coach. Provide brief, encouraging insights based on user progress data.',
              },
              {
                role: 'user',
                content: `Based on this data: ${totalHabits} habits, ${completedToday} completed today, ${totalGoals} goals (${activeGoals} active), longest streak ${longestStreak} days. Provide 1-2 personalized, encouraging insights in 1-2 sentences each.`,
              },
            ],
            max_tokens: 150,
            temperature: 0.7,
          }),
        })

        if (response.ok) {
          const data = await response.json()
          const aiMessage = data.choices[0]?.message?.content
          if (aiMessage) {
            enhancedInsights = [aiMessage, ...insights.slice(0, 2)]
          }
        }
      } catch (error) {
        // Fall back to rule-based insights if AI fails
        console.warn('AI API call failed, using rule-based insights:', error)
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        insights: enhancedInsights.slice(0, 3), // Return top 3 insights
        stats: {
          totalHabits,
          completedToday,
          totalGoals,
          activeGoals,
          completedGoals,
          longestStreak,
          avgStreak,
          goalProgress,
          weekRate,
        },
      },
    })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}

