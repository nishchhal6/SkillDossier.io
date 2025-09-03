import React from 'react';
import { motion } from 'framer-motion';
import { StarRating } from './StarRating';
import type { Mentor } from '../types';

interface MentorCardProps {
  mentor: Mentor;
  onView: (mentor: Mentor) => void;
  variant?: 'default' | 'grid';
}

export const MentorCard: React.FC<MentorCardProps> = ({ mentor, onView, variant = 'default' }) => {
  if (variant === 'grid') {
    return (
      <motion.div
        className="bg-white dark:bg-slate-800 rounded-xl p-4 lg:p-6 border border-gray-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition-colors cursor-pointer"
        whileHover={{ y: -4, boxShadow: '0 8px 25px rgba(0,0,0,0.15)' }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onView(mentor)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onView(mentor)}
      >
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <img
            src={mentor.avatar}
            alt={`${mentor.name}'s profile`}
            className="w-16 h-16 rounded-full object-cover mx-auto sm:mx-0"
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 dark:text-white text-base lg:text-lg mb-1 text-center sm:text-left">
              {mentor.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-2 text-sm lg:text-base text-center sm:text-left">
              {mentor.title} @ {mentor.company}
            </p>
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-3">
              <StarRating rating={mentor.rating} />
              <span className="text-gray-500 dark:text-gray-400 text-sm">
                {mentor.rating}
              </span>
            </div>
          </div>
          <div className="w-full sm:w-auto">
            <motion.button
              className="w-full sm:w-auto px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                onView(mentor);
              }}
            >
              View
            </motion.button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition-colors cursor-pointer"
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onView(mentor)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onView(mentor)}
    >
      <img
        src={mentor.avatar}
        alt={`${mentor.name}'s profile`}
        className="w-12 h-12 rounded-full object-cover"
      />
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900 dark:text-white">
          {mentor.name}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm">
          {mentor.title} @ {mentor.company}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <StarRating rating={mentor.rating} size={14} />
        </div>
      </div>
      <motion.button
        className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded text-sm font-medium transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={(e) => {
          e.stopPropagation();
          onView(mentor);
        }}
      >
        View
      </motion.button>
    </motion.div>
  );
};