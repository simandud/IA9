import React, { useState } from 'react';
import { Clock, User, BookOpen, Search, Filter } from 'lucide-react';
import { blogPosts } from '../data/mockData';

const BlogCard = ({ post }) => {
  const categoryColors = {
    Fitness: 'bg-blue-100 text-blue-700',
    Nutrition: 'bg-green-100 text-green-700',
    'Mental Health': 'bg-purple-100 text-purple-700',
    Sleep: 'bg-indigo-100 text-indigo-700',
    Wellness: 'bg-cyan-100 text-cyan-700'
  };

  return (
    <div className="card hover:scale-105 transition-all duration-300 cursor-pointer group overflow-hidden">
      <div className="relative h-48 mb-4 -mx-6 -mt-6 overflow-hidden">
        <div
          className="w-full h-full bg-gradient-to-br from-primary-400 to-secondary-400 group-hover:scale-110 transition-transform duration-300"
        >
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute bottom-4 left-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[post.category]} backdrop-blur-sm`}>
              {post.category}
            </span>
          </div>
        </div>
      </div>

      <h3 className="text-xl font-bold mb-3 group-hover:text-primary-600 transition-colors">
        {post.title}
      </h3>

      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>

      <div className="flex items-center justify-between text-sm text-gray-500 border-t pt-4">
        <div className="flex items-center gap-2">
          <User className="w-4 h-4" />
          <span>{post.author}</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{post.readTime} min</span>
          </div>
          <span>{post.date}</span>
        </div>
      </div>
    </div>
  );
};

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'Fitness', 'Nutrition', 'Mental Health', 'Sleep', 'Wellness'];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="card bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="flex items-center gap-3 mb-3">
          <BookOpen className="w-10 h-10" />
          <div>
            <h2 className="text-3xl font-bold">Health & Wellness Blog</h2>
            <p className="text-lg opacity-90">Expert insights, tips, and research-backed articles</p>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-400 focus:outline-none transition-all"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl font-medium transition-all ${
                  selectedCategory === category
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

      {/* Featured Article */}
      {selectedCategory === 'All' && searchTerm === '' && (
        <div className="card bg-gradient-to-br from-primary-500 to-secondary-500 text-white p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                Featured Article
              </span>
              <h2 className="text-3xl font-bold mb-4">{blogPosts[0].title}</h2>
              <p className="text-lg opacity-90 mb-6">{blogPosts[0].excerpt}</p>
              <div className="flex items-center gap-4 mb-6 text-sm">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{blogPosts[0].author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{blogPosts[0].readTime} min read</span>
                </div>
              </div>
              <button className="bg-white text-primary-600 px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
                Read Article
              </button>
            </div>
            <div className="hidden lg:flex items-center justify-center">
              <div className="w-full h-64 bg-white/10 rounded-2xl backdrop-blur-sm flex items-center justify-center">
                <BookOpen className="w-32 h-32 opacity-30" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="card text-center py-12">
          <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-xl text-gray-500">No articles found. Try adjusting your filters.</p>
        </div>
      )}

      {/* Newsletter Signup */}
      <div className="card bg-gradient-to-br from-purple-500 to-pink-500 text-white">
        <div className="text-center max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold mb-3">Stay Updated!</h3>
          <p className="text-lg opacity-90 mb-6">
            Subscribe to our newsletter and get the latest health tips, workout plans, and nutrition advice delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-purple-600 px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
