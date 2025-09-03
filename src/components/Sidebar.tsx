import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, BookOpen, TrendingUp, Rocket } from 'lucide-react';
import clsx from 'clsx';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'mentors', label: 'Mentors', icon: Users },
  { id: 'resources', label: 'Resources', icon: BookOpen },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  return (
    <aside className="w-16 xl:w-64 bg-slate-900 dark:bg-slate-900 text-white p-4 xl:p-6 fixed left-0 top-0 h-full z-40" role="navigation" aria-label="Main navigation">
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Rocket size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold hidden xl:block">SkillDossier.io</span>
        </div>
      </div>
      
      <nav>
        <ul className="space-y-2" role="list">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <li key={item.id}>
                <motion.button
                  onClick={() => onTabChange(item.id)}
                  className={clsx(
                    'w-full flex items-center gap-3 px-3 xl:px-4 py-3 rounded-lg text-left transition-colors duration-200',
                    isActive
                      ? 'bg-slate-800 text-blue-400'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  )}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  aria-current={isActive ? 'page' : undefined}
                  role="menuitem"
                  title={item.label}
                >
                  <Icon size={20} />
                  <span className="hidden xl:block">{item.label}</span>
                </motion.button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};