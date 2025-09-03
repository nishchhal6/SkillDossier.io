import React from 'react';
import { motion } from 'framer-motion';
import { CourseCard } from './CourseCard';
import { MentorCard } from './MentorCard';
import { courses, mentors } from '../data/mockData';
import type { Mentor } from '../types';
import { Sparkles } from 'lucide-react';

interface DashboardProps {
  onViewMentor: (mentor: Mentor) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onViewMentor }) => {
  const featuredMentors = mentors.slice(0, 3);
  const featuredCourses = courses.slice(0, 2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Welcome Section */}
      <motion.div
        className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 lg:p-8 text-white"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className="text-2xl lg:text-3xl font-bold mb-4">Welcome back!</h2>
        <p className="text-blue-100 text-base lg:text-lg">
          Ready to take the next step in your career? Your mentors and learning paths are waiting for you.
        </p>
      </motion.div>

      {/* Skill Development Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Skill Development
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Explore these learning paths and courses to grow your skills.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          {featuredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <CourseCard course={course} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Featured Mentors Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Featured Mentors
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Connect with top mentors in your field.
        </p>
        <div className="space-y-4">
          {featuredMentors.map((mentor, index) => (
            <motion.div
              key={mentor.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <MentorCard mentor={mentor} onView={onViewMentor} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* AI Recommendations */}
      <motion.section
        className="bg-white dark:bg-slate-800 rounded-xl p-6 lg:p-8 border border-gray-200 dark:border-slate-700"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="text-blue-500" size={24} />
          <h3 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
            AI Recommendations
          </h3>
        </div>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Tell us about your skills and goals to get personalized recommendations for resources and mentors.
        </p>
        <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
            Your Current Skills
          </h4>
          <div className="flex flex-wrap gap-2">
            {['React', 'JavaScript', 'Node.js', 'TypeScript'].map((skill) => (
              <span
                key={skill}
                className="px-2 lg:px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 rounded-full text-xs lg:text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};