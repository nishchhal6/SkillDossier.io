import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SearchBar } from './SearchBar';
import { MentorCard } from './MentorCard';
import { mentors } from '../data/mockData';
import type { Mentor } from '../types';

interface MentorsPageProps {
  onViewMentor: (mentor: Mentor) => void;
}

export const MentorsPage: React.FC<MentorsPageProps> = ({ onViewMentor }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMentors = useMemo(() => {
    if (!searchQuery.trim()) return mentors;
    
    const query = searchQuery.toLowerCase();
    return mentors.filter(mentor =>
      mentor.name.toLowerCase().includes(query) ||
      mentor.title.toLowerCase().includes(query) ||
      mentor.company.toLowerCase().includes(query) ||
      mentor.skills.some(skill => skill.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Find a Mentor
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Browse our network of experienced professionals.
        </p>
        
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by name, skill, or company..."
        />
      </div>

      {filteredMentors.length === 0 ? (
        <motion.div
          className="text-center py-8 lg:py-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="text-4xl lg:text-6xl mb-4">🔍</div>
          <h3 className="text-lg lg:text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No mentors found
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-base lg:text-lg">
            No mentors found matching your search.
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
          {filteredMentors.map((mentor, index) => (
            <motion.div
              key={mentor.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <MentorCard mentor={mentor} onView={onViewMentor} variant="grid" />
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};