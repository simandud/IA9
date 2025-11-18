import React, { useState } from 'react';
import { Play, Clock, Flame, TrendingUp, Filter, Search } from 'lucide-react';
import { exercises } from '../data/mockData';

const ExerciseCard = ({ exercise, onStart }) => {
  const difficultyColors = {
    Beginner: 'bg-green-100 text-green-700',
    Intermediate: 'bg-yellow-100 text-yellow-700',
    Advanced: 'bg-red-100 text-red-700'
  };

  return (
    <div className="card hover:scale-105 transition-all duration-300 cursor-pointer group">
      <div className="flex items-start justify-between mb-4">
        <div className="bg-gradient-to-br from-primary-100 to-secondary-100 p-4 rounded-xl text-4xl group-hover:scale-110 transition-transform">
          {exercise.icon}
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${difficultyColors[exercise.difficulty]}`}>
          {exercise.difficulty}
        </span>
      </div>

      <h3 className="text-xl font-bold mb-2">{exercise.name}</h3>
      <p className="text-sm text-gray-600 mb-4">{exercise.description}</p>

      <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{exercise.duration} min</span>
        </div>
        <div className="flex items-center gap-1">
          <Flame className="w-4 h-4 text-orange-500" />
          <span>{exercise.calories} kcal</span>
        </div>
        <div className="bg-secondary-100 text-secondary-700 px-2 py-1 rounded-full text-xs font-semibold">
          {exercise.category}
        </div>
      </div>

      <button
        onClick={() => onStart(exercise)}
        className="w-full btn-primary flex items-center justify-center gap-2"
      >
        <Play className="w-5 h-5" />
        Start Workout
      </button>
    </div>
  );
};

const Exercises = () => {
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'Cardio', 'Strength', 'Flexibility', 'Full Body'];

  const filteredExercises = exercises.filter(exercise => {
    const matchesCategory = filter === 'All' || exercise.category === filter;
    const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          exercise.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleStartExercise = (exercise) => {
    alert(`Starting ${exercise.name}! Timer will begin... 🏃‍♂️`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="card bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <h2 className="text-3xl font-bold mb-2">Exercise Library 💪</h2>
        <p className="text-lg opacity-90">Choose your workout and start your fitness journey</p>
      </div>

      {/* Search and Filter */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search exercises..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-400 focus:outline-none transition-all"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 rounded-xl font-medium transition-all ${
                  filter === category
                    ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Exercise Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExercises.map((exercise) => (
          <ExerciseCard key={exercise.id} exercise={exercise} onStart={handleStartExercise} />
        ))}
      </div>

      {filteredExercises.length === 0 && (
        <div className="card text-center py-12">
          <p className="text-xl text-gray-500">No exercises found. Try adjusting your filters.</p>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <TrendingUp className="w-8 h-8 mb-2" />
          <p className="text-3xl font-bold">24</p>
          <p className="opacity-90">Workouts This Month</p>
        </div>
        <div className="card bg-gradient-to-br from-orange-500 to-red-500 text-white">
          <Flame className="w-8 h-8 mb-2" />
          <p className="text-3xl font-bold">4,250</p>
          <p className="opacity-90">Calories Burned</p>
        </div>
        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <Clock className="w-8 h-8 mb-2" />
          <p className="text-3xl font-bold">12.5</p>
          <p className="opacity-90">Hours Active</p>
        </div>
      </div>
    </div>
  );
};

export default Exercises;
