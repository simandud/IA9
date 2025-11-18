import React from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Apple, Clock, Flame, TrendingUp } from 'lucide-react';
import { mealPlans } from '../data/mockData';

const MealCard = ({ meal }) => {
  const mealColors = {
    Breakfast: 'from-yellow-400 to-orange-400',
    Lunch: 'from-green-400 to-emerald-400',
    Dinner: 'from-blue-400 to-indigo-400',
    Snack: 'from-pink-400 to-purple-400'
  };

  const macroData = [
    { name: 'Protein', value: meal.protein, color: '#3b82f6' },
    { name: 'Carbs', value: meal.carbs, color: '#10b981' },
    { name: 'Fats', value: meal.fats, color: '#f59e0b' }
  ];

  return (
    <div className="card hover:scale-105 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className={`bg-gradient-to-br ${mealColors[meal.meal]} p-4 rounded-xl text-4xl`}>
          {meal.icon}
        </div>
        <div className="text-right">
          <span className="text-xs font-semibold text-gray-500">{meal.time}</span>
          <p className="text-lg font-bold text-gray-800">{meal.meal}</p>
        </div>
      </div>

      <h3 className="text-xl font-bold mb-2">{meal.name}</h3>
      <p className="text-sm text-gray-600 mb-4">{meal.description}</p>

      <div className="bg-gradient-to-r from-orange-100 to-red-100 p-3 rounded-xl mb-4">
        <div className="flex items-center justify-center gap-2">
          <Flame className="w-5 h-5 text-orange-600" />
          <span className="text-2xl font-bold text-orange-700">{meal.calories}</span>
          <span className="text-sm text-orange-600">kcal</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="bg-blue-50 p-2 rounded-lg text-center">
          <p className="text-xs text-gray-600">Protein</p>
          <p className="text-lg font-bold text-blue-600">{meal.protein}g</p>
        </div>
        <div className="bg-green-50 p-2 rounded-lg text-center">
          <p className="text-xs text-gray-600">Carbs</p>
          <p className="text-lg font-bold text-green-600">{meal.carbs}g</p>
        </div>
        <div className="bg-amber-50 p-2 rounded-lg text-center">
          <p className="text-xs text-gray-600">Fats</p>
          <p className="text-lg font-bold text-amber-600">{meal.fats}g</p>
        </div>
      </div>
    </div>
  );
};

const Nutrition = () => {
  const totalCalories = mealPlans.reduce((sum, meal) => sum + meal.calories, 0);
  const totalProtein = mealPlans.reduce((sum, meal) => sum + meal.protein, 0);
  const totalCarbs = mealPlans.reduce((sum, meal) => sum + meal.carbs, 0);
  const totalFats = mealPlans.reduce((sum, meal) => sum + meal.fats, 0);

  const macroData = [
    { name: 'Protein', value: totalProtein, color: '#3b82f6' },
    { name: 'Carbs', value: totalCarbs, color: '#10b981' },
    { name: 'Fats', value: totalFats, color: '#f59e0b' }
  ];

  const caloriesByMeal = mealPlans.map(meal => ({
    name: meal.meal,
    calories: meal.calories
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="card bg-gradient-to-r from-green-500 to-emerald-500 text-white">
        <h2 className="text-3xl font-bold mb-2">Nutrition Planner 🥗</h2>
        <p className="text-lg opacity-90">Personalized meal plans to fuel your body</p>
      </div>

      {/* Daily Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card bg-gradient-to-br from-orange-500 to-red-500 text-white">
          <Flame className="w-8 h-8 mb-2" />
          <p className="text-3xl font-bold">{totalCalories}</p>
          <p className="opacity-90">Total Calories</p>
        </div>
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <span className="text-3xl mb-2">💪</span>
          <p className="text-3xl font-bold">{totalProtein}g</p>
          <p className="opacity-90">Protein</p>
        </div>
        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <span className="text-3xl mb-2">🌾</span>
          <p className="text-3xl font-bold">{totalCarbs}g</p>
          <p className="opacity-90">Carbs</p>
        </div>
        <div className="card bg-gradient-to-br from-amber-500 to-orange-500 text-white">
          <span className="text-3xl mb-2">🥑</span>
          <p className="text-3xl font-bold">{totalFats}g</p>
          <p className="opacity-90">Fats</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Calorie Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={caloriesByMeal}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="calories" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="text-xl font-bold mb-4">Macronutrient Breakdown</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={macroData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {macroData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {macroData.map((macro) => (
              <div key={macro.name} className="text-center">
                <div className="w-4 h-4 rounded-full mx-auto mb-1" style={{ backgroundColor: macro.color }}></div>
                <p className="text-xs text-gray-600">{macro.name}</p>
                <p className="text-sm font-bold">{macro.value}g</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Meal Plans */}
      <div>
        <h3 className="text-2xl font-bold mb-4">Today's Meal Plan</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mealPlans.map((meal) => (
            <MealCard key={meal.id} meal={meal} />
          ))}
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="card bg-gradient-to-br from-purple-50 to-blue-50">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="text-2xl">🤖</span>
          AI Nutrition Tips
        </h3>
        <div className="space-y-3">
          <div className="bg-white p-4 rounded-xl">
            <p className="text-sm font-semibold text-primary-600 mb-1">Optimize Post-Workout</p>
            <p className="text-sm text-gray-700">Add a protein shake within 30 minutes after your workout to maximize muscle recovery. Aim for 20-30g of protein.</p>
          </div>
          <div className="bg-white p-4 rounded-xl">
            <p className="text-sm font-semibold text-green-600 mb-1">Increase Fiber</p>
            <p className="text-sm text-gray-700">You're averaging 18g of fiber daily. Add legumes or whole grains to reach the recommended 25-30g for better digestion.</p>
          </div>
          <div className="bg-white p-4 rounded-xl">
            <p className="text-sm font-semibold text-orange-600 mb-1">Meal Timing</p>
            <p className="text-sm text-gray-700">Your energy levels peak when you eat breakfast before 9 AM. Consider moving your breakfast 30 minutes earlier.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nutrition;
