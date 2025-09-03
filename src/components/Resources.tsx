import React from 'react';
import { motion } from 'framer-motion';
import { CourseCard } from './CourseCard';
import { courses } from '../data/mockData';
import { BookOpen, Video, FileText, Link } from 'lucide-react';

export const Resources: React.FC = () => {
  const resourceTypes = [
    { icon: Video, label: 'Video Tutorials', count: 150 },
    { icon: FileText, label: 'Articles', count: 320 },
    { icon: BookOpen, label: 'eBooks', count: 85 },
    { icon: Link, label: 'External Links', count: 240 },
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
          Learning Resources
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Access curated learning materials to advance your skills.
        </p>
      </div>

      {/* Resource Type Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {resourceTypes.map((type, index) => {
          const Icon = type.icon;
          return (
            <motion.div
              key={type.label}
              className="bg-white dark:bg-slate-800 rounded-lg p-4 lg:p-6 border border-gray-200 dark:border-slate-700 text-center cursor-pointer hover:border-blue-500 dark:hover:border-blue-400 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
            >
              <Icon className="mx-auto mb-2 lg:mb-3 text-blue-500" size={24} />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm lg:text-base">
                {type.label}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-xs lg:text-sm">
                {type.count} resources
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Featured Courses */}
      <div>
        <h3 className="text-lg lg:text-xl font-bold text-gray-900 dark:text-white mb-4 lg:mb-6">
          Featured Learning Paths
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <CourseCard course={course} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};