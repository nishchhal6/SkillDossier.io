import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { currentUser } from '../data/mockData';

interface HeaderProps {
  title: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 px-4 lg:px-8 py-4 flex justify-between items-center">
      <div>
        <h1 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
      </div>
      
      <div className="flex items-center gap-4">
        <motion.button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </motion.button>
        
        <div className="hidden md:flex items-center gap-3">
          <img
            src={currentUser.avatar}
            alt={`${currentUser.name}'s profile`}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="text-sm">
            <p className="font-medium text-gray-900 dark:text-white">{currentUser.name}</p>
            <p className="text-gray-500 dark:text-gray-400">{currentUser.email}</p>
          </div>
        </div>
        
        {/* Mobile Profile */}
        <div className="md:hidden">
          <img
            src={currentUser.avatar}
            alt={`${currentUser.name}'s profile`}
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>
      </div>
    </header>
  );
};