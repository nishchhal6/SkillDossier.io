import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Award, Target, Calendar } from 'lucide-react';

export const Progress: React.FC = () => {
  const stats = [
    { label: 'Courses Completed', value: 8, icon: Award, color: 'text-green-500' },
    { label: 'Learning Hours', value: 142, icon: TrendingUp, color: 'text-blue-500' },
    { label: 'Active Goals', value: 3, icon: Target, color: 'text-purple-500' },
    { label: 'Mentoring Sessions', value: 12, icon: Calendar, color: 'text-orange-500' },
  ];

  const recentAchievements = [
    {
      title: 'React Advanced Patterns',
      description: 'Completed advanced React course',
      date: '2 days ago',
      type: 'course'
    },
    {
      title: 'System Design Fundamentals',
      description: 'Started new learning path',
      date: '1 week ago',
      type: 'start'
    },
    {
      title: 'Mentoring Session with Sarah',
      description: 'Discussed career growth strategies',
      date: '1 week ago',
      type: 'session'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Your Progress
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Track your learning journey and achievements.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              className="bg-white dark:bg-slate-800 rounded-xl p-4 lg:p-6 border border-gray-200 dark:border-slate-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Icon className={`mb-2 lg:mb-3 ${stat.color}`} size={20} />
              <div className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {stat.value}
              </div>
              <div className="text-gray-500 dark:text-gray-400 text-xs lg:text-sm">
                {stat.label}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 lg:p-8 border border-gray-200 dark:border-slate-700">
        <h3 className="text-lg lg:text-xl font-bold text-gray-900 dark:text-white mb-4 lg:mb-6">
          Recent Achievements
        </h3>
        <div className="space-y-4">
          {recentAchievements.map((achievement, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-slate-700 rounded-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm lg:text-base">
                  {achievement.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-1">
                  {achievement.description}
                </p>
                <span className="text-gray-500 dark:text-gray-400 text-xs">
                  {achievement.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Current Goals */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 lg:p-8 border border-gray-200 dark:border-slate-700">
        <h3 className="text-lg lg:text-xl font-bold text-gray-900 dark:text-white mb-4 lg:mb-6">
          Current Learning Goals
        </h3>
        <div className="space-y-4">
          {[
            { goal: 'Master System Design', progress: 65, deadline: 'Mar 2024' },
            { goal: 'Complete React Advanced Course', progress: 80, deadline: 'Feb 2024' },
            { goal: 'Land Senior Developer Role', progress: 40, deadline: 'Jun 2024' },
          ].map((goal, index) => (
            <motion.div
              key={index}
              className="space-y-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0">
                <h4 className="font-medium text-gray-900 dark:text-white text-sm lg:text-base">
                  {goal.goal}
                </h4>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Target: {goal.deadline}
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-slate-600 rounded-full h-2">
                <motion.div
                  className="bg-blue-500 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${goal.progress}%` }}
                  transition={{ delay: 0.5 + index * 0.2, duration: 1 }}
                />
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {goal.progress}% complete
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};