import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Filter, Search, Star, Eye, GitBranch, Calendar, Code, Zap, Heart, Award } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  category: string;
  demoUrl: string;
  githubUrl: string;
  featured: boolean;
  stars: number;
  views: number;
  commits: number;
  status: 'completed' | 'in-progress' | 'planning';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  completionDate: string;
  highlights: string[];
}

const Project: React.FC = () => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [likedProjects, setLikedProjects] = useState<Set<number>>(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [animateCards, setAnimateCards] = useState(false);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setIsLoading(false);
      setAnimateCards(true);
    }, 1000);
  }, []);

  const projects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with React, Node.js, and Stripe integration.',
      longDescription: 'A comprehensive e-commerce platform built with modern technologies. Features include user authentication, product catalog with advanced filtering, shopping cart with persistent storage, secure payment processing with Stripe, order management system, admin dashboard, and real-time inventory tracking.',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redux', 'Express'],
      category: 'web',
      demoUrl: '#',
      githubUrl: '#',
      featured: true,
      stars: 245,
      views: 1200,
      commits: 156,
      status: 'completed',
      difficulty: 'advanced',
      completionDate: '2024-01-15',
      highlights: ['Payment Integration', 'Real-time Updates', 'Admin Dashboard', 'Mobile Responsive']
    },
    {
      id: 2,
      title: 'AI Task Management',
      description: 'Smart task management with AI-powered prioritization and team collaboration.',
      longDescription: 'An intelligent task management system that uses machine learning to prioritize tasks, predict completion times, and optimize team workflows. Features include AI-powered task suggestions, smart scheduling, team collaboration tools, progress analytics, and integration with popular productivity tools.',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React', 'TypeScript', 'Python', 'TensorFlow', 'Firebase', 'Material-UI'],
      category: 'ai',
      demoUrl: '#',
      githubUrl: '#',
      featured: true,
      stars: 189,
      views: 890,
      commits: 203,
      status: 'in-progress',
      difficulty: 'advanced',
      completionDate: '2024-03-20',
      highlights: ['AI Integration', 'Smart Scheduling', 'Team Collaboration', 'Analytics Dashboard']
    },
    {
      id: 3,
      title: 'Weather Analytics Dashboard',
      description: 'Beautiful weather dashboard with predictive analytics and interactive maps.',
      longDescription: 'A comprehensive weather analytics platform featuring real-time weather data, predictive modeling, interactive maps with multiple layers, historical data analysis, custom alerts, and detailed forecasting. Built with modern web technologies for optimal performance.',
      image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['Vue.js', 'D3.js', 'Chart.js', 'OpenWeather API', 'Mapbox'],
      category: 'data',
      demoUrl: '#',
      githubUrl: '#',
      featured: false,
      stars: 156,
      views: 670,
      commits: 89,
      status: 'completed',
      difficulty: 'intermediate',
      completionDate: '2023-11-10',
      highlights: ['Interactive Maps', 'Predictive Analytics', 'Real-time Data', 'Custom Alerts']
    },
    {
      id: 4,
      title: 'Crypto Trading Bot',
      description: 'Automated cryptocurrency trading bot with machine learning algorithms.',
      longDescription: 'An advanced cryptocurrency trading bot that uses machine learning algorithms to analyze market trends, execute trades automatically, and manage risk. Features include multiple trading strategies, backtesting capabilities, portfolio management, and real-time market analysis.',
      image: 'https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['Python', 'TensorFlow', 'Pandas', 'WebSocket', 'Docker', 'PostgreSQL'],
      category: 'ai',
      demoUrl: '#',
      githubUrl: '#',
      featured: true,
      stars: 312,
      views: 1500,
      commits: 278,
      status: 'completed',
      difficulty: 'advanced',
      completionDate: '2024-02-05',
      highlights: ['ML Algorithms', 'Automated Trading', 'Risk Management', 'Backtesting']
    },
    {
      id: 5,
      title: 'Social Media Analytics',
      description: 'Comprehensive social media analytics platform with sentiment analysis.',
      longDescription: 'A powerful social media analytics tool that tracks engagement across multiple platforms, performs sentiment analysis on comments and posts, generates detailed reports, and provides actionable insights for social media strategy optimization.',
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React', 'Python', 'NLP', 'MongoDB', 'Redis', 'Docker'],
      category: 'data',
      demoUrl: '#',
      githubUrl: '#',
      featured: false,
      stars: 98,
      views: 450,
      commits: 134,
      status: 'in-progress',
      difficulty: 'intermediate',
      completionDate: '2024-04-15',
      highlights: ['Sentiment Analysis', 'Multi-platform', 'Real-time Tracking', 'Custom Reports']
    },
    {
      id: 6,
      title: 'Mobile Fitness Tracker',
      description: 'Cross-platform fitness app with workout planning and progress tracking.',
      longDescription: 'A comprehensive fitness tracking application for mobile devices featuring workout planning, exercise library with video demonstrations, progress tracking with detailed analytics, social features for motivation, and integration with wearable devices.',
      image: 'https://images.pexels.com/photos/4968364/pexels-photo-4968364.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React Native', 'Redux', 'Node.js', 'MongoDB', 'Socket.io'],
      category: 'mobile',
      demoUrl: '#',
      githubUrl: '#',
      featured: false,
      stars: 167,
      views: 780,
      commits: 145,
      status: 'completed',
      difficulty: 'intermediate',
      completionDate: '2023-12-20',
      highlights: ['Cross-platform', 'Workout Planning', 'Progress Analytics', 'Social Features']
    }
  ];

  const categories = [
    { value: 'all', label: 'All Projects', icon: <Code className="h-4 w-4" /> },
    { value: 'web', label: 'Web Apps', icon: <Zap className="h-4 w-4" /> },
    { value: 'mobile', label: 'Mobile Apps', icon: <Eye className="h-4 w-4" /> },
    { value: 'data', label: 'Data & Analytics', icon: <GitBranch className="h-4 w-4" /> },
    { value: 'ai', label: 'AI & ML', icon: <Award className="h-4 w-4" /> },
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'stars', label: 'Most Stars' },
  ];

  const filteredProjects = projects
    .filter(project => {
      const matchesFilter = filter === 'all' || project.category === filter;
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesFilter && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.completionDate).getTime() - new Date(a.completionDate).getTime();
        case 'oldest':
          return new Date(a.completionDate).getTime() - new Date(b.completionDate).getTime();
        case 'popular':
          return b.views - a.views;
        case 'stars':
          return b.stars - a.stars;
        default:
          return 0;
      }
    });

  const handleLike = (projectId: number) => {
    setLikedProjects(prev => {
      const newSet = new Set(prev);
      if (newSet.has(projectId)) {
        newSet.delete(projectId);
      } else {
        newSet.add(projectId);
      }
      return newSet;
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-emerald-100 text-emerald-700';
      case 'in-progress': return 'bg-blue-100 text-blue-700';
      case 'planning': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Loading amazing projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Animated Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 animate-fade-in">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Projects</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-slide-up">
            Explore my journey through code, creativity, and innovation
          </p>
          
          {/* Stats Bar */}
          <div className="flex justify-center space-x-8 mt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{projects.length}</div>
              <div className="text-sm text-gray-500">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600">{projects.reduce((sum, p) => sum + p.stars, 0)}</div>
              <div className="text-sm text-gray-500">Stars</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">{projects.reduce((sum, p) => sum + p.commits, 0)}</div>
              <div className="text-sm text-gray-500">Commits</div>
            </div>
          </div>
        </div>

        {/* Interactive Controls */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-12 border border-gray-100">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search projects, technologies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setFilter(category.value)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                    filter === category.value
                      ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:scale-105'
                  }`}
                >
                  {category.icon}
                  <span>{category.label}</span>
                </button>
              ))}
            </div>

            {/* Sort and View Controls */}
            <div className="flex items-center space-x-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <div className="flex bg-gray-100 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
                  }`}
                >
                  <div className="grid grid-cols-2 gap-1 w-4 h-4">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="bg-gray-600 rounded-sm"></div>
                    ))}
                  </div>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
                  }`}
                >
                  <div className="space-y-1 w-4 h-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="bg-gray-600 h-1 rounded-sm"></div>
                    ))}
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Projects Grid/List */}
        <div className={`${
          viewMode === 'grid' 
            ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-8' 
            : 'space-y-6'
        }`}>
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 ${
                animateCards ? 'animate-fade-in-up' : 'opacity-0'
              } ${viewMode === 'list' ? 'flex' : ''}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Project Image */}
              <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-64 flex-shrink-0' : ''}`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className={`object-cover group-hover:scale-110 transition-transform duration-700 ${
                    viewMode === 'list' ? 'w-full h-full' : 'w-full h-48'
                  }`}
                />
                
                {/* Overlay with Actions */}
                <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center space-x-4">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="bg-white text-gray-900 p-3 rounded-full hover:bg-gray-100 transition-colors transform hover:scale-110"
                  >
                    <Eye className="h-5 w-5" />
                  </button>
                  <a
                    href={project.demoUrl}
                    className="bg-white text-gray-900 p-3 rounded-full hover:bg-gray-100 transition-colors transform hover:scale-110"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                  <a
                    href={project.githubUrl}
                    className="bg-white text-gray-900 p-3 rounded-full hover:bg-gray-100 transition-colors transform hover:scale-110"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                </div>

                {/* Status Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                    {project.status.replace('-', ' ').toUpperCase()}
                  </span>
                </div>

                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-4 right-4">
                    <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center">
                      <Star className="h-3 w-3 mr-1" />
                      Featured
                    </div>
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="p-6 flex-1">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  <button
                    onClick={() => handleLike(project.id)}
                    className={`p-2 rounded-full transition-all transform hover:scale-110 ${
                      likedProjects.has(project.id)
                        ? 'text-red-500 bg-red-50'
                        : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${likedProjects.has(project.id) ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {viewMode === 'list' ? project.longDescription : project.description}
                </p>

                {/* Project Stats */}
                <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 mr-1" />
                    {project.stars}
                  </div>
                  <div className="flex items-center">
                    <Eye className="h-4 w-4 mr-1" />
                    {project.views}
                  </div>
                  <div className="flex items-center">
                    <GitBranch className="h-4 w-4 mr-1" />
                    {project.commits}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(project.completionDate).toLocaleDateString()}
                  </div>
                </div>

                {/* Difficulty Badge */}
                <div className="mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(project.difficulty)}`}>
                    {project.difficulty.toUpperCase()}
                  </span>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-medium hover:from-blue-200 hover:to-purple-200 transition-all cursor-pointer"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Highlights */}
                {viewMode === 'list' && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Key Features:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {project.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-xl font-medium hover:bg-blue-700 transition-colors transform hover:scale-105"
                  >
                    View Details
                  </button>
                  <a
                    href={project.demoUrl}
                    className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-xl font-medium hover:bg-gray-200 transition-colors text-center"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No projects found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria</p>
            <button
              onClick={() => {
                setFilter('all');
                setSearchTerm('');
              }}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="relative">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-64 object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 bg-white text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  ✕
                </button>
              </div>
              
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedProject.title}</h2>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span className={`px-3 py-1 rounded-full ${getStatusColor(selectedProject.status)}`}>
                        {selectedProject.status.replace('-', ' ').toUpperCase()}
                      </span>
                      <span className={`px-3 py-1 rounded-full ${getDifficultyColor(selectedProject.difficulty)}`}>
                        {selectedProject.difficulty.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <a
                      href={selectedProject.demoUrl}
                      className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors flex items-center"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </a>
                    <a
                      href={selectedProject.githubUrl}
                      className="bg-gray-800 text-white px-4 py-2 rounded-xl hover:bg-gray-900 transition-colors flex items-center"
                    >
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </a>
                  </div>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                  {selectedProject.longDescription}
                </p>

                <div className="grid md:grid-cols-2 gap-8 mb-6">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-3">Technologies Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 mb-3">Project Stats</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Stars:</span>
                        <span className="font-medium">{selectedProject.stars}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Views:</span>
                        <span className="font-medium">{selectedProject.views}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Commits:</span>
                        <span className="font-medium">{selectedProject.commits}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Completed:</span>
                        <span className="font-medium">{new Date(selectedProject.completionDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 mb-3">Key Highlights</h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {selectedProject.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center text-gray-600">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.8s ease-out 0.2s both;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out both;
        }
      `}</style>
    </div>
  );
};

export default Project;