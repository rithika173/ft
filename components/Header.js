import React from 'react';
import { Bell } from 'lucide-react';

const Header = ({ userData }) => {
  return (
    <header className="glass-card p-6">
      <div className="flex items-center justify-between">
        {/* App Logo & Name */}
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl font-bold">F</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold gradient-text">FitTrack</h1>
            <p className="text-gray-700 dark:text-gray-300 text-sm">Your Personal Fitness Companion</p>
          </div>
        </div>

        {/* User Profile & Actions */}
        <div className="flex items-center space-x-4">
          <button className="btn-secondary" aria-label="Notifications">
            <Bell className="w-5 h-5" />
          </button>
          
          {/* Profile removed as requested */}
        </div>
      </div>
    </header>
  );
};

export default Header;
