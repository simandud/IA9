import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, Target, Award, Flame, Droplets, Moon, Heart, Activity } from 'lucide-react';
import { weeklyProgress, userData, achievements, aiTips, motivationalQuotes } from '../data/mockData';

const StatCard = ({ title, value, target, unit, icon: Icon, color, progress }) => {
  const percentage = target ? (value / target) * 100 : 0;

  return (
    <div className={`stat-card ${color}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="bg-white/20 p-3 rounded-xl">
          <Icon className="w-6 h-6" />
        </div>
        <div className="text-right">
          <p className="text-sm opacity-90">{title}</p>
          <p className="text-2xl font-bold">
            {value}{unit}
          </p>
        </div>
      </div>
      {target && (
        <>
          <div className="w-full bg-white/20 rounded-full h-2 mb-2">
            <div
              className="bg-white h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(percentage, 100)}%` }}
            ></div>
          </div>
          <p className="text-sm opacity-75">Goal: {target}{unit}</p>
        </>
      )}
    </div>
  );
};

const Dashboard = ({ userData }) => {
  const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
  const todayProgress = weeklyProgress[weeklyProgress.length - 1];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div className="card bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Welcome back, {userData.name.split(' ')[0]}! 👋</h2>
            <p className="text-lg opacity-90 italic">"{randomQuote}"</p>
          </div>
          <div className="text-center bg-white/20 px-6 py-4 rounded-xl backdrop-blur-sm">
            <Flame className="w-8 h-8 mx-auto mb-2 text-orange-300" />
            <p className="text-3xl font-bold">{userData.streak}</p>
            <p className="text-sm opacity-90">Day Streak</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Steps Today"
          value={userData.goals.steps.current}
          target={userData.goals.steps.target}
          unit=""
          icon={Activity}
          color="from-blue-500 to-blue-600"
        />
        <StatCard
          title="Calories"
          value={userData.goals.calories.current}
          target={userData.goals.calories.target}
          unit=" kcal"
          icon={Flame}
          color="from-orange-500 to-red-500"
        />
        <StatCard
          title="Hydration"
          value={userData.goals.water.current}
          target={userData.goals.water.target}
          unit="/8"
          icon={Droplets}
          color="from-cyan-500 to-blue-500"
        />
        <StatCard
          title="Sleep"
          value={userData.goals.sleep.current}
          target={userData.goals.sleep.target}
          unit="h"
          icon={Moon}
          color="from-indigo-500 to-purple-500"
        />
      </div>

      {/* Progress Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Progress Line Chart */}
        <div className="card">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary-500" />
            Weekly Progress
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={weeklyProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="day" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '2px solid #1aa08a',
                  borderRadius: '12px',
                  padding: '12px'
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="fitness" stroke="#0075e6" strokeWidth={3} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="nutrition" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="mental" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="sleep" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Today's Performance Radar */}
        <div className="card">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-primary-500" />
            Today's Performance
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={[todayProgress]}>
              <PolarGrid stroke="#e0e0e0" />
              <PolarAngleAxis dataKey="day" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} />
              <Radar name="Performance" dataKey="fitness" stroke="#0075e6" fill="#0075e6" fillOpacity={0.6} />
              <Radar name="Nutrition" dataKey="nutrition" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
              <Radar name="Mental" dataKey="mental" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
              <Radar name="Sleep" dataKey="sleep" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Insights */}
      <div className="card bg-gradient-to-br from-purple-50 to-blue-50">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="text-2xl">🤖</span>
          AI-Powered Insights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {aiTips.slice(0, 4).map((tip) => (
            <div key={tip.id} className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start gap-3">
                <span className="text-3xl">{tip.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-primary-600 bg-primary-100 px-2 py-1 rounded-full">
                      {tip.category}
                    </span>
                    <span className="text-xs text-gray-500">{tip.confidence}% confidence</span>
                  </div>
                  <p className="text-sm text-gray-700">{tip.tip}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="card">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-primary-500" />
          Recent Achievements
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`p-4 rounded-xl text-center transition-all ${
                achievement.unlocked
                  ? 'bg-gradient-to-br from-amber-100 to-yellow-50 shadow-md hover:scale-105'
                  : 'bg-gray-100 opacity-60'
              }`}
            >
              <span className={`text-4xl ${achievement.unlocked ? 'animate-pulse-soft' : 'grayscale'}`}>
                {achievement.icon}
              </span>
              <p className="text-xs font-semibold mt-2">{achievement.name}</p>
              {achievement.unlocked && achievement.date && (
                <p className="text-xs text-gray-500 mt-1">{achievement.date}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
