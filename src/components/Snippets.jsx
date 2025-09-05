import React, { useState } from 'react';
import { Copy, Heart, BookmarkPlus, Search, Filter } from 'lucide-react';

// SearchBar Component
const SearchBar = ({ searchTerm, setSearchTerm }) => (
  <div className="flex-1 relative">
    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
    <input
      type="text"
      placeholder="Search snippets..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
    />
  </div>
);

// CategoryFilter Component
const CategoryFilter = ({ categories, selectedCategory, setSelectedCategory }) => (
  <div className="flex items-center space-x-2">
    <Filter className="h-5 w-5 text-gray-400" />
    <select
      value={selectedCategory}
      onChange={(e) => setSelectedCategory(e.target.value)}
      className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 capitalize"
    >
      {categories.map((category) => (
        <option key={category} value={category}>
          {category === 'all' ? 'All Categories' : category}
        </option>
      ))}
    </select>
  </div>
);

// SnippetCard Component
const SnippetCard = ({ snippet, copyToClipboard }) => (
  <div className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
    <div className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors">
            {snippet.title}
          </h3>
          <p className="text-sm text-purple-600 font-medium mb-2">by {snippet.author}</p>
          <span className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium capitalize">
            {snippet.category}
          </span>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => copyToClipboard(snippet.code)}
            className="text-gray-500 hover:text-purple-600 transition-colors p-2 hover:bg-purple-50 rounded-lg"
            title="Copy code"
          >
            <Copy className="h-4 w-4" />
          </button>
          <button className="text-gray-500 hover:text-pink-600 transition-colors p-2 hover:bg-pink-50 rounded-lg">
            <BookmarkPlus className="h-4 w-4" />
          </button>
        </div>
      </div>

      <p className="text-gray-600 mb-4 text-sm leading-relaxed">{snippet.description}</p>

      <div className="bg-gray-900 rounded-xl p-4 overflow-x-auto mb-4">
        <pre className="text-sm text-gray-300 font-mono">
          <code>{snippet.code}</code>
        </pre>
      </div>

      <div className="flex items-center justify-between">
        <button className="flex items-center space-x-2 text-gray-500 hover:text-pink-600 transition-colors">
          <Heart className="h-4 w-4" />
          <span className="text-sm font-medium">{snippet.likes} likes</span>
        </button>

        <button className="text-purple-600 hover:text-purple-700 text-sm font-medium transition-colors">
          View Full Code
        </button>
      </div>
    </div>
  </div>
);

// Main Snippets Component
const Snippets = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'javascript', 'react', 'css', 'python', 'typescript'];

  const snippets = [
    // ... your snippet objects (same as before)
  ];

  const filteredSnippets = snippets.filter((snippet) => {
    const matchesSearch =
      snippet.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      snippet.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || snippet.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
  };

  return (
    <div className="min-h-screen pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Code
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {' '}
              Snippets
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover and share useful code snippets from our talented community
          </p>
        </div>

        {/* Search & Filter */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-12 flex flex-col md:flex-row gap-4">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </div>

        {/* Snippets Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {filteredSnippets.map((snippet) => (
            <SnippetCard key={snippet.id} snippet={snippet} copyToClipboard={copyToClipboard} />
          ))}
        </div>

        {/* Submit Snippet CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Share Your Code</h3>
            <p className="mb-6 text-purple-100">
              Help others by sharing your favorite code snippets and solutions
            </p>
            <button className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-purple-50 transition-colors">
              Submit Snippet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Snippets;
