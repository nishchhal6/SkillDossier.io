import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Calendar, Users } from 'lucide-react';
import { StarRating } from './StarRating';
import type { Mentor } from '../types';

interface MentorProfileProps {
  mentor: Mentor;
  onBack: () => void;
}

export const MentorProfile: React.FC<MentorProfileProps> = ({ mentor, onBack }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Back Button */}
      <motion.button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
        whileHover={{ x: -4 }}
        whileTap={{ scale: 0.98 }}
      >
        <ArrowLeft size={20} />
        <span>Back to mentors</span>
      </motion.button>

      {/* Profile Header */}
      <motion.div
        className="bg-white dark:bg-slate-800 rounded-xl p-6 lg:p-8 border border-gray-200 dark:border-slate-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-shrink-0">
            <img
              src={mentor.avatar}
              alt={`${mentor.name}'s profile`}
              className="w-24 lg:w-32 h-24 lg:h-32 rounded-full object-cover border-4 border-blue-500 mx-auto md:mx-0"
            />
          </div>
          
          <div className="flex-1">
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2 text-center md:text-left">
              {mentor.name}
            </h1>
            <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 mb-4 text-center md:text-left">
              {mentor.title} @ {mentor.company}
            </p>
            
            <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
              <div className="flex items-center gap-2">
                <StarRating rating={mentor.rating} size={20} />
                <span className="text-base lg:text-lg font-semibold text-gray-900 dark:text-white">
                  {mentor.rating}
                </span>
                <span className="text-gray-500 dark:text-gray-400">
                  ({mentor.menteeCount} mentees)
                </span>
              </div>
            </div>
            
            <div className="flex justify-center md:justify-start">
              <motion.button
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Request Mentorship
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* About Section */}
      <motion.div
        className="bg-white dark:bg-slate-800 rounded-xl p-6 lg:p-8 border border-gray-200 dark:border-slate-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4">
          About Me
        </h2>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm lg:text-base">
          {mentor.bio}
        </p>
      </motion.div>

      {/* Skills Section */}
      <motion.div
        className="bg-white dark:bg-slate-800 rounded-xl p-6 lg:p-8 border border-gray-200 dark:border-slate-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Skills & Expertise
        </h2>
        <div className="flex flex-wrap gap-3">
          {mentor.skills.map((skill) => (
            <span
              key={skill}
              className="px-3 lg:px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 rounded-full font-medium text-sm lg:text-base"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Experience Section */}
      <motion.div
        className="bg-white dark:bg-slate-800 rounded-xl p-6 lg:p-8 border border-gray-200 dark:border-slate-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4 lg:mb-6">
          Experience
        </h2>
        <div className="space-y-6">
          {mentor.experience.map((exp, index) => (
            <div key={index} className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-lg lg:text-xl font-semibold text-gray-900 dark:text-white mb-1">
                {exp.title}
              </h3>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 mb-2">
                <span className="text-blue-600 dark:text-blue-400 font-medium">
                  {exp.company}
                </span>
                <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                  <Calendar size={16} />
                  <span>{exp.duration}</span>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm lg:text-base">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};