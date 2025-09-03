import React, { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { MentorsPage } from './components/MentorsPage';
import { MentorProfile } from './components/MentorProfile';
import { CoursesPage } from './components/CoursesPage';
import { Resources } from './components/Resources';
import { Progress } from './components/Progress';
import type { Mentor } from './types';

type Page = 'dashboard' | 'mentors' | 'mentor-profile' | 'courses' | 'resources' | 'progress';

function AppContent() {
  const [activePage, setActivePage] = useState<Page>('dashboard');
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);

  const handleViewMentor = (mentor: Mentor) => {
    setSelectedMentor(mentor);
    setActivePage('mentor-profile');
  };

  const handleBackToMentors = () => {
    setSelectedMentor(null);
    setActivePage('mentors');
  };

  const getPageTitle = () => {
    switch (activePage) {
      case 'dashboard': return 'Dashboard';
      case 'mentors': return 'Find a Mentor';
      case 'mentor-profile': return selectedMentor?.name || 'Mentor Profile';
      case 'courses': return 'Learning Courses';
      case 'resources': return 'Resources';
      case 'progress': return 'Progress';
      default: return 'Dashboard';
    }
  };

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard onViewMentor={handleViewMentor} />;
      case 'mentors':
        return <MentorsPage onViewMentor={handleViewMentor} />;
      case 'mentor-profile':
        return selectedMentor ? (
          <MentorProfile mentor={selectedMentor} onBack={handleBackToMentors} />
        ) : null;
      case 'courses':
        return <CoursesPage />;
      case 'resources':
        return <Resources />;
      case 'progress':
        return <Progress />;
      default:
        return <Dashboard onViewMentor={handleViewMentor} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors">
      <Sidebar 
        activeTab={activePage === 'mentor-profile' ? 'mentors' : activePage}
        onTabChange={(tab) => setActivePage(tab as Page)} 
      />
      
      <div className="ml-16 xl:ml-64">
        <Header title={getPageTitle()} />
        <main className="p-4 lg:p-8" role="main">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;