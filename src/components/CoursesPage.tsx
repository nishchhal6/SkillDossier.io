import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SearchBar } from './SearchBar';
import { CourseCard } from './CourseCard';
import { courses } from '../data/mockData';
import { Filter } from 'lucide-react';
import type { Course } from '../types';

export const CoursesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  const difficulties = ['all', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredCourses = useMemo(() => {
    let filtered = courses;

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query)
      );
    }

    // Filter by difficulty
    if (selectedDifficulty !== 'all') {
      filtered = filtered.filter(course => course.difficulty === selectedDifficulty);
    }

    return filtered;
  }, [searchQuery, selectedDifficulty]);

  const getDifficultyColor = (difficulty: Course['difficulty']) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'Advanced':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Learning Courses
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Discover courses to accelerate your career growth and skill development.
          </p>
        </div>
        
        {/* Mobile Filter Toggle */}
        <motion.button
          onClick={() => setShowFilters(!showFilters)}
          className="lg:hidden flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Filter size={20} />
          Filters
        </motion.button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search courses by title or description..."
          />
        </div>
        
        {/* Desktop Filters */}
        <div className="hidden lg:flex items-center gap-4">
          <span className="text-gray-700 dark:text-gray-300 font-medium">Difficulty:</span>
          <div className="flex gap-2">
            {difficulties.map((difficulty) => (
              <motion.button
                key={difficulty}
                onClick={() => setSelectedDifficulty(difficulty)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedDifficulty === difficulty
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-slate-600'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {difficulty === 'all' ? 'All Levels' : difficulty}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Filters */}
      <motion.div
        className={`lg:hidden overflow-hidden ${showFilters ? 'block' : 'hidden'}`}
        initial={false}
        animate={{ height: showFilters ? 'auto' : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700">
          <h3 className="font-medium text-gray-900 dark:text-white mb-3">Filter by Difficulty</h3>
          <div className="grid grid-cols-2 gap-2">
            {difficulties.map((difficulty) => (
              <motion.button
                key={difficulty}
                onClick={() => setSelectedDifficulty(difficulty)}
                className={`px-3 py-2 rounded-lg font-medium transition-colors text-sm ${
                  selectedDifficulty === difficulty
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {difficulty === 'all' ? 'All Levels' : difficulty}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Course Stats */}
      <motion.div
        className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 lg:p-8 text-white"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
          <div className="text-center">
            <div className="text-2xl lg:text-3xl font-bold mb-1">{courses.length}</div>
            <div className="text-blue-100 text-sm lg:text-base">Total Courses</div>
          </div>
          <div className="text-center">
            <div className="text-2xl lg:text-3xl font-bold mb-1">
              {courses.reduce((sum, course) => sum + course.students, 0).toLocaleString()}
            </div>
            <div className="text-blue-100 text-sm lg:text-base">Active Students</div>
          </div>
          <div className="text-center">
            <div className="text-2xl lg:text-3xl font-bold mb-1">
              {courses.filter(c => c.difficulty === 'Beginner').length}
            </div>
            <div className="text-blue-100 text-sm lg:text-base">Beginner Friendly</div>
          </div>
          <div className="text-center">
            <div className="text-2xl lg:text-3xl font-bold mb-1">95%</div>
            <div className="text-blue-100 text-sm lg:text-base">Completion Rate</div>
          </div>
        </div>
      </motion.div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600 dark:text-gray-300">
          {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''} found
        </p>
        {selectedDifficulty !== 'all' && (
          <motion.button
            onClick={() => setSelectedDifficulty('all')}
            className="text-blue-500 hover:text-blue-600 text-sm font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Clear filters
          </motion.button>
        )}
      </div>

      {/* Courses Grid */}
      {filteredCourses.length === 0 ? (
        <motion.div
          className="text-center py-12 lg:py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="text-6xl lg:text-8xl mb-4">📚</div>
          <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 dark:text-white mb-2">
            No courses found
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-base lg:text-lg">
            Try adjusting your search or filter criteria.
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <CourseCard course={course} />
            </motion.div>
          ))}
        </div>
      )}

      {/* Learning Path Recommendations */}
      <motion.div
        className="bg-white dark:bg-slate-800 rounded-xl p-6 lg:p-8 border border-gray-200 dark:border-slate-700"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Recommended Learning Paths
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Based on your current skills and career goals, here are some suggested learning paths.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: 'Frontend Mastery',
              description: 'Complete path from React basics to advanced patterns',
              courses: 6,
              duration: '16 weeks',
              color: 'bg-blue-500'
            },
            {
              title: 'Full-Stack Journey',
              description: 'Frontend to backend development expertise',
              courses: 8,
              duration: '20 weeks',
              color: 'bg-purple-500'
            },
            {
              title: 'Leadership Track',
              description: 'Technical leadership and management skills',
              courses: 5,
              duration: '12 weeks',
              color: 'bg-green-500'
            }
          ].map((path, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4 lg:p-6 cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-600 transition-colors"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className={`w-12 h-12 ${path.color} rounded-lg flex items-center justify-center mb-4`}>
                <span className="text-white text-xl">🎯</span>
              </div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                {path.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                {path.description}
              </p>
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>{path.courses} courses</span>
                <span>{path.duration}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};