import React from 'react';
import { Menu, Bell, Settings, Trophy, User } from 'lucide-react';

const Header = ({ currentView, setCurrentView, userData }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">W</span>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  WellnessAI
                </h1>
                <p className="text-xs text-gray-500">Your Health Companion</p>
              </div>
            </div>
          </div>

          <nav className="hidden md:flex space-x-1">
            {['dashboard', 'exercises', 'nutrition', 'wellness', 'blog', 'profile'].map((view) => (
              <button
                key={view}
                onClick={() => setCurrentView(view)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  currentView === view
                    ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {view.charAt(0).toUpperCase() + view.slice(1)}
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-gradient-to-r from-amber-100 to-amber-50 px-3 py-1 rounded-full">
              <Trophy className="w-4 h-4 text-amber-600" />
              <span className="font-semibold text-amber-700">{userData.points}</span>
            </div>

            <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-all">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            </button>

            <img
              src={userData.avatar}
              alt="User avatar"
              className="w-10 h-10 rounded-full border-2 border-primary-400 cursor-pointer hover:border-primary-600 transition-all"
              onClick={() => setCurrentView('profile')}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
