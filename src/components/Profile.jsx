import React, { useState } from 'react';
import { User, Mail, Calendar, Award, TrendingUp, Target, Settings, Edit2, Save } from 'lucide-react';
import { achievements, wellnessStats } from '../data/mockData';

const Profile = ({ userData }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: userData.name,
    email: userData.email,
    weightGoal: userData.goals.weight.target,
    stepsGoal: userData.goals.steps.target,
    caloriesGoal: userData.goals.calories.target,
    waterGoal: userData.goals.water.target,
    sleepGoal: userData.goals.sleep.target
  });

  const handleSave = () => {
    setIsEditing(false);
    alert('Profile updated successfully! 🎉');
  };

  const memberSince = new Date(userData.joinDate).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Profile Header */}
      <div className="card bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="relative">
            <img
              src={userData.avatar}
              alt="Profile"
              className="w-32 h-32 rounded-full border-4 border-white shadow-xl"
            />
            <div className="absolute -bottom-2 -right-2 bg-white text-primary-600 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
              {userData.level}
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-bold mb-2">{userData.name}</h2>
            <p className="text-lg opacity-90 mb-3">{userData.email}</p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <div className="bg-white/20 px-4 py-2 rounded-xl backdrop-blur-sm">
                <p className="text-sm opacity-90">Member Since</p>
                <p className="font-bold">{memberSince}</p>
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-xl backdrop-blur-sm">
                <p className="text-sm opacity-90">Total Points</p>
                <p className="font-bold">{userData.points}</p>
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-xl backdrop-blur-sm">
                <p className="text-sm opacity-90">Current Streak</p>
                <p className="font-bold">{userData.streak} days 🔥</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-white text-primary-600 px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center gap-2"
          >
            {isEditing ? <Save className="w-5 h-5" /> : <Edit2 className="w-5 h-5" />}
            {isEditing ? 'Save Changes' : 'Edit Profile'}
          </button>
        </div>
      </div>

      {/* Goals Section */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <Target className="w-6 h-6 text-primary-500" />
            Health Goals
          </h3>
          {isEditing && (
            <button
              onClick={handleSave}
              className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              Save All
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl">
            <p className="text-sm text-gray-600 mb-2">Weight Goal</p>
            {isEditing ? (
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={profileData.weightGoal}
                  onChange={(e) => setProfileData({ ...profileData, weightGoal: e.target.value })}
                  className="w-20 px-3 py-2 rounded-lg border-2 border-blue-300 focus:border-blue-500 focus:outline-none"
                />
                <span className="text-sm text-gray-600">kg</span>
              </div>
            ) : (
              <p className="text-2xl font-bold text-blue-600">{profileData.weightGoal} kg</p>
            )}
            <p className="text-xs text-gray-500 mt-1">Current: {userData.goals.weight.current} kg</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl">
            <p className="text-sm text-gray-600 mb-2">Daily Steps</p>
            {isEditing ? (
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={profileData.stepsGoal}
                  onChange={(e) => setProfileData({ ...profileData, stepsGoal: e.target.value })}
                  className="w-24 px-3 py-2 rounded-lg border-2 border-green-300 focus:border-green-500 focus:outline-none"
                />
                <span className="text-sm text-gray-600">steps</span>
              </div>
            ) : (
              <p className="text-2xl font-bold text-green-600">{profileData.stepsGoal}</p>
            )}
            <p className="text-xs text-gray-500 mt-1">Today: {userData.goals.steps.current}</p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl">
            <p className="text-sm text-gray-600 mb-2">Daily Calories</p>
            {isEditing ? (
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={profileData.caloriesGoal}
                  onChange={(e) => setProfileData({ ...profileData, caloriesGoal: e.target.value })}
                  className="w-20 px-3 py-2 rounded-lg border-2 border-orange-300 focus:border-orange-500 focus:outline-none"
                />
                <span className="text-sm text-gray-600">kcal</span>
              </div>
            ) : (
              <p className="text-2xl font-bold text-orange-600">{profileData.caloriesGoal} kcal</p>
            )}
            <p className="text-xs text-gray-500 mt-1">Today: {userData.goals.calories.current} kcal</p>
          </div>

          <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-4 rounded-xl">
            <p className="text-sm text-gray-600 mb-2">Daily Water</p>
            {isEditing ? (
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={profileData.waterGoal}
                  onChange={(e) => setProfileData({ ...profileData, waterGoal: e.target.value })}
                  className="w-16 px-3 py-2 rounded-lg border-2 border-cyan-300 focus:border-cyan-500 focus:outline-none"
                />
                <span className="text-sm text-gray-600">glasses</span>
              </div>
            ) : (
              <p className="text-2xl font-bold text-cyan-600">{profileData.waterGoal} glasses</p>
            )}
            <p className="text-xs text-gray-500 mt-1">Today: {userData.goals.water.current}/8</p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl">
            <p className="text-sm text-gray-600 mb-2">Sleep Target</p>
            {isEditing ? (
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.5"
                  value={profileData.sleepGoal}
                  onChange={(e) => setProfileData({ ...profileData, sleepGoal: e.target.value })}
                  className="w-16 px-3 py-2 rounded-lg border-2 border-purple-300 focus:border-purple-500 focus:outline-none"
                />
                <span className="text-sm text-gray-600">hours</span>
              </div>
            ) : (
              <p className="text-2xl font-bold text-purple-600">{profileData.sleepGoal}h</p>
            )}
            <p className="text-xs text-gray-500 mt-1">Last night: {userData.goals.sleep.current}h</p>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="card">
        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Award className="w-6 h-6 text-primary-500" />
          Achievements ({achievements.filter(a => a.unlocked).length}/{achievements.length})
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`p-6 rounded-xl text-center transition-all ${
                achievement.unlocked
                  ? 'bg-gradient-to-br from-amber-100 to-yellow-50 shadow-md hover:scale-105 cursor-pointer'
                  : 'bg-gray-100 opacity-50'
              }`}
            >
              <span className={`text-5xl mb-3 block ${achievement.unlocked ? 'animate-pulse-soft' : 'grayscale'}`}>
                {achievement.icon}
              </span>
              <p className="font-semibold text-sm">{achievement.name}</p>
              {achievement.unlocked && achievement.date && (
                <p className="text-xs text-gray-500 mt-2">{achievement.date}</p>
              )}
              {!achievement.unlocked && (
                <p className="text-xs text-gray-400 mt-2">Locked</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="card bg-gradient-to-br from-primary-50 to-secondary-50">
        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-primary-500" />
          Your Impact
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="text-center bg-white p-4 rounded-xl">
            <p className="text-3xl font-bold text-primary-600">24</p>
            <p className="text-sm text-gray-600">Workouts</p>
          </div>
          <div className="text-center bg-white p-4 rounded-xl">
            <p className="text-3xl font-bold text-orange-600">4,250</p>
            <p className="text-sm text-gray-600">Calories Burned</p>
          </div>
          <div className="text-center bg-white p-4 rounded-xl">
            <p className="text-3xl font-bold text-green-600">125</p>
            <p className="text-sm text-gray-600">Meals Tracked</p>
          </div>
          <div className="text-center bg-white p-4 rounded-xl">
            <p className="text-3xl font-bold text-blue-600">186</p>
            <p className="text-sm text-gray-600">Hours Slept</p>
          </div>
          <div className="text-center bg-white p-4 rounded-xl">
            <p className="text-3xl font-bold text-purple-600">{userData.streak}</p>
            <p className="text-sm text-gray-600">Day Streak</p>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="card">
        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Settings className="w-6 h-6 text-primary-500" />
          Preferences
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div>
              <p className="font-semibold">Email Notifications</p>
              <p className="text-sm text-gray-600">Receive daily wellness tips and reminders</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div>
              <p className="font-semibold">Push Notifications</p>
              <p className="text-sm text-gray-600">Get motivational reminders throughout the day</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div>
              <p className="font-semibold">Wearable Sync</p>
              <p className="text-sm text-gray-600">Automatically sync data from connected devices</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
