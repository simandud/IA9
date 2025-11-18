import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Exercises from './components/Exercises';
import Nutrition from './components/Nutrition';
import Wellness from './components/Wellness';
import Blog from './components/Blog';
import Profile from './components/Profile';
import { userData, motivationalQuotes } from './data/mockData';
import { MessageCircle, X } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [showChat, setShowChat] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    // Show motivational notification after 3 seconds
    const timer = setTimeout(() => {
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 5000);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard userData={userData} />;
      case 'exercises':
        return <Exercises />;
      case 'nutrition':
        return <Nutrition />;
      case 'wellness':
        return <Wellness userData={userData} />;
      case 'blog':
        return <Blog />;
      case 'profile':
        return <Profile userData={userData} />;
      default:
        return <Dashboard userData={userData} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <Header currentView={currentView} setCurrentView={setCurrentView} userData={userData} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderView()}
      </main>

      {/* Motivational Notification */}
      {showNotification && (
        <div className="fixed top-20 right-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-4 rounded-2xl shadow-2xl animate-fade-in z-50 max-w-sm">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💪</span>
            <div className="flex-1">
              <p className="font-semibold mb-1">Daily Motivation</p>
              <p className="text-sm opacity-90">
                {motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]}
              </p>
            </div>
            <button
              onClick={() => setShowNotification(false)}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Chat Support Button */}
      <button
        onClick={() => setShowChat(!showChat)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-primary-500 to-secondary-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all z-50"
      >
        {showChat ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {/* Chat Widget */}
      {showChat && (
        <div className="fixed bottom-24 right-6 bg-white rounded-2xl shadow-2xl w-96 h-[500px] flex flex-col animate-fade-in z-50">
          <div className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white p-4 rounded-t-2xl">
            <h3 className="font-bold text-lg">Chat with Health Advisor</h3>
            <p className="text-sm opacity-90">We typically reply in a few minutes</p>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            <div className="bg-gray-100 p-3 rounded-xl max-w-[80%]">
              <p className="text-sm">Hi! I'm your AI health advisor. How can I help you today?</p>
              <p className="text-xs text-gray-500 mt-1">Just now</p>
            </div>

            <div className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white p-3 rounded-xl max-w-[80%] ml-auto">
              <p className="text-sm">Hello! I need help with my workout plan.</p>
              <p className="text-xs opacity-75 mt-1">Just now</p>
            </div>

            <div className="bg-gray-100 p-3 rounded-xl max-w-[80%]">
              <p className="text-sm">
                I'd be happy to help with your workout plan! Based on your current fitness level and goals,
                I recommend starting with 3-4 sessions per week combining cardio and strength training.
                Would you like me to create a personalized plan for you?
              </p>
              <p className="text-xs text-gray-500 mt-1">Just now</p>
            </div>
          </div>

          <div className="p-4 border-t">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-primary-400 focus:outline-none"
              />
              <button className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition-all">
                Send
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl">W</span>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  WellnessAI
                </span>
              </div>
              <p className="text-sm text-gray-600">
                Your holistic health companion powered by AI. Transform your wellness journey today.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Features</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Exercise Tracking</li>
                <li>Nutrition Planning</li>
                <li>Sleep Monitoring</li>
                <li>Mental Wellness</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>About Us</li>
                <li>Careers</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>support@wellnessai.com</li>
                <li>1-800-WELLNESS</li>
                <li>Community Forum</li>
                <li>Social Media</li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600">
            <p>&copy; 2024 WellnessAI. All rights reserved. Built with care for your health.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
