import React, { useState } from 'react';
import { Moon, Droplets, Smile, Heart, TrendingUp, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Wellness = ({ userData }) => {
  const [mood, setMood] = useState(4);
  const [waterIntake, setWaterIntake] = useState(userData.goals.water.current);

  const sleepData = [
    { day: 'Mon', hours: 7.5, quality: 85 },
    { day: 'Tue', hours: 8, quality: 90 },
    { day: 'Wed', hours: 6.5, quality: 70 },
    { day: 'Thu', hours: 7.8, quality: 88 },
    { day: 'Fri', hours: 8.2, quality: 92 },
    { day: 'Sat', hours: 9, quality: 95 },
    { day: 'Sun', hours: 8.5, quality: 90 }
  ];

  const moodEmojis = [
    { value: 1, emoji: '😢', label: 'Very Bad', color: 'bg-red-500' },
    { value: 2, emoji: '😕', label: 'Bad', color: 'bg-orange-500' },
    { value: 3, emoji: '😐', label: 'Okay', color: 'bg-yellow-500' },
    { value: 4, emoji: '🙂', label: 'Good', color: 'bg-lime-500' },
    { value: 5, emoji: '😄', label: 'Excellent', color: 'bg-green-500' }
  ];

  const handleWaterClick = () => {
    if (waterIntake < userData.goals.water.target) {
      setWaterIntake(waterIntake + 1);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="card bg-gradient-to-r from-purple-500 to-indigo-500 text-white">
        <h2 className="text-3xl font-bold mb-2">Wellness Tracker 🌟</h2>
        <p className="text-lg opacity-90">Monitor your sleep, hydration, and mental well-being</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Hydration Tracker */}
        <div className="card bg-gradient-to-br from-cyan-50 to-blue-50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Droplets className="w-6 h-6 text-blue-500" />
              Hydration
            </h3>
            <span className="text-2xl font-bold text-blue-600">
              {waterIntake}/{userData.goals.water.target}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2 mb-4">
            {[...Array(8)].map((_, i) => (
              <button
                key={i}
                onClick={handleWaterClick}
                className={`p-3 rounded-xl transition-all ${
                  i < waterIntake
                    ? 'bg-gradient-to-br from-blue-400 to-cyan-400 text-white scale-105'
                    : 'bg-gray-200 text-gray-400 hover:bg-gray-300'
                }`}
              >
                💧
              </button>
            ))}
          </div>

          <button
            onClick={handleWaterClick}
            disabled={waterIntake >= userData.goals.water.target}
            className={`w-full py-3 rounded-xl font-semibold transition-all ${
              waterIntake >= userData.goals.water.target
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-lg'
            }`}
          >
            {waterIntake >= userData.goals.water.target ? '✅ Goal Reached!' : '+ Add Glass'}
          </button>
        </div>

        {/* Mood Tracker */}
        <div className="card bg-gradient-to-br from-pink-50 to-purple-50">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Smile className="w-6 h-6 text-purple-500" />
            Today's Mood
          </h3>

          <div className="flex justify-center mb-4">
            <span className="text-6xl">{moodEmojis.find(m => m.value === mood)?.emoji}</span>
          </div>

          <div className="space-y-2 mb-4">
            {moodEmojis.map((moodOption) => (
              <button
                key={moodOption.value}
                onClick={() => setMood(moodOption.value)}
                className={`w-full p-3 rounded-xl transition-all flex items-center gap-3 ${
                  mood === moodOption.value
                    ? `${moodOption.color} text-white shadow-lg scale-105`
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                <span className="text-2xl">{moodOption.emoji}</span>
                <span className="font-semibold">{moodOption.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sleep Summary */}
        <div className="card bg-gradient-to-br from-indigo-50 to-purple-50">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Moon className="w-6 h-6 text-indigo-500" />
            Sleep Quality
          </h3>

          <div className="text-center mb-4">
            <div className="inline-block bg-gradient-to-br from-indigo-500 to-purple-500 text-white p-6 rounded-2xl">
              <p className="text-4xl font-bold">{userData.goals.sleep.current}h</p>
              <p className="text-sm opacity-90">Last Night</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between bg-white p-3 rounded-xl">
              <span className="text-sm text-gray-600">Sleep Goal</span>
              <span className="font-bold text-indigo-600">{userData.goals.sleep.target}h</span>
            </div>
            <div className="flex items-center justify-between bg-white p-3 rounded-xl">
              <span className="text-sm text-gray-600">Avg. This Week</span>
              <span className="font-bold text-indigo-600">7.9h</span>
            </div>
            <div className="flex items-center justify-between bg-white p-3 rounded-xl">
              <span className="text-sm text-gray-600">Sleep Quality</span>
              <span className="font-bold text-green-600">88%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sleep Trends */}
      <div className="card">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary-500" />
          Sleep Trends
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={sleepData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="day" stroke="#666" />
            <YAxis yAxisId="left" stroke="#666" label={{ value: 'Hours', angle: -90, position: 'insideLeft' }} />
            <YAxis yAxisId="right" orientation="right" stroke="#666" label={{ value: 'Quality %', angle: 90, position: 'insideRight' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '2px solid #6366f1',
                borderRadius: '12px',
                padding: '12px'
              }}
            />
            <Line yAxisId="left" type="monotone" dataKey="hours" stroke="#6366f1" strokeWidth={3} dot={{ r: 5 }} name="Sleep Hours" />
            <Line yAxisId="right" type="monotone" dataKey="quality" stroke="#10b981" strokeWidth={3} dot={{ r: 5 }} name="Quality %" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Wellness Tips */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card bg-gradient-to-br from-blue-500 to-indigo-500 text-white">
          <Heart className="w-10 h-10 mb-3" />
          <h3 className="text-xl font-bold mb-2">Stress Management</h3>
          <p className="opacity-90 mb-4">Try these breathing exercises for 5 minutes daily to reduce stress and improve focus.</p>
          <button className="bg-white text-indigo-600 px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition-all">
            Start Exercise
          </button>
        </div>

        <div className="card bg-gradient-to-br from-green-500 to-emerald-500 text-white">
          <Calendar className="w-10 h-10 mb-3" />
          <h3 className="text-xl font-bold mb-2">Meditation Challenge</h3>
          <p className="opacity-90 mb-4">Join our 21-day meditation challenge to build a lasting mindfulness habit.</p>
          <button className="bg-white text-emerald-600 px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition-all">
            Join Challenge
          </button>
        </div>
      </div>

      {/* Wearable Integration */}
      <div className="card bg-gradient-to-br from-purple-50 to-blue-50">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="text-2xl">⌚</span>
          Wearable Devices
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-xl border-2 border-green-300">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold">Apple Watch</span>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Connected</span>
            </div>
            <p className="text-sm text-gray-600">Last synced: 2 min ago</p>
          </div>
          <div className="bg-white p-4 rounded-xl border-2 border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold">Fitbit</span>
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Disconnected</span>
            </div>
            <p className="text-sm text-gray-600">Connect your device</p>
          </div>
          <div className="bg-white p-4 rounded-xl border-2 border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold">Oura Ring</span>
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Disconnected</span>
            </div>
            <p className="text-sm text-gray-600">Connect your device</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wellness;
