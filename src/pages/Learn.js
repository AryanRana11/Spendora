import React, { useState, useEffect } from 'react';
import { Play, Clock, Star, Filter, BookOpen } from 'lucide-react';
import './Learn.css';

const Learn = () => {
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [watchedVideos, setWatchedVideos] = useState([]);
  const [likedVideos, setLikedVideos] = useState([]);

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const topics = ['All', 'Budgeting', 'Credit', 'Investing Basics', 'Debt Management', 'Savings', 'Financial Planning'];

  const videos = [
    {
      id: 1,
      title: "How to Budget Your Money",
      url: "https://youtu.be/WNm_ez1h7Tc?si=AG3DnBZgTGuMTefs",
      thumbnail: 'https://img.youtube.com/vi/WNm_ez1h7Tc/maxresdefault.jpg',
      duration: '12:45',
      level: 'Beginner',
      topic: 'Budgeting',
      description: "Learn the fundamentals of creating and managing a budget"
    },
    {
      id: 2,
      title: "Personal Finance Basics",
      url: "https://www.youtube.com/watch?v=MVd0SOappiQ",
      thumbnail: 'https://img.youtube.com/vi/MVd0SOappiQ/maxresdefault.jpg',
      duration: '15:30',
      level: 'Beginner',
      topic: 'Financial Planning',
      description: "Essential personal finance concepts everyone should know"
    },
    {
      id: 3,
      title: "Money Management Tips",
      url: "https://youtu.be/UcAY6qRHlw0?si=TyYsZ-5VQpyGB3xH",
      thumbnail: 'https://img.youtube.com/vi/UcAY6qRHlw0/maxresdefault.jpg',
      duration: '18:20',
      level: 'Intermediate',
      topic: 'Savings',
      description: "Practical tips for better money management"
    },
    {
      id: 4,
      title: "Financial Planning Guide",
      url: "https://youtu.be/JP__utZQLb8?si=k5Trmy_0dmIl8ScF",
      thumbnail: 'https://img.youtube.com/vi/JP__utZQLb8/maxresdefault.jpg',
      duration: '22:15',
      level: 'Intermediate',
      topic: 'Financial Planning',
      description: "Comprehensive guide to financial planning"
    },
    {
      id: 5,
      title: "Investment Fundamentals",
      url: "https://youtu.be/T7JHfLGm_GY?si=7xWjUPuZIimbOuad",
      thumbnail: 'https://img.youtube.com/vi/T7JHfLGm_GY/maxresdefault.jpg',
      duration: '25:40',
      level: 'Advanced',
      topic: 'Investing Basics',
      description: "Understanding the basics of investing and building wealth"
    }
  ];

  useEffect(() => {
    // Load watched and liked videos from localStorage
    const watched = JSON.parse(localStorage.getItem('spendora_watched_videos') || '[]');
    const liked = JSON.parse(localStorage.getItem('spendora_liked_videos') || '[]');
    setWatchedVideos(watched);
    setLikedVideos(liked);
  }, []);

  const filteredContent = videos.filter(item => {
    const matchesLevel = selectedLevel === 'All' || item.level === selectedLevel;
    const matchesTopic = selectedTopic === 'All' || item.topic === selectedTopic;
    return matchesLevel && matchesTopic;
  });

  const toggleWatched = (videoId) => {
    const newWatched = watchedVideos.includes(videoId)
      ? watchedVideos.filter(id => id !== videoId)
      : [...watchedVideos, videoId];
    
    setWatchedVideos(newWatched);
    localStorage.setItem('spendora_watched_videos', JSON.stringify(newWatched));
  };

  const toggleLiked = (videoId) => {
    const newLiked = likedVideos.includes(videoId)
      ? likedVideos.filter(id => id !== videoId)
      : [...likedVideos, videoId];
    
    setLikedVideos(newLiked);
    localStorage.setItem('spendora_liked_videos', JSON.stringify(newLiked));
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return '#4CAF50';
      case 'Intermediate': return '#FF9800';
      case 'Advanced': return '#F44336';
      default: return '#B0BEC5';
    }
  };

  return (
    <div className="learn-page">
      <div className="container">
        <div className="learn-header">
          <div className="header-content">
            <h1>Financial Learning Hub</h1>
            <p>Expand your financial knowledge with curated content from trusted experts</p>
          </div>
          <div className="learn-stats">
            <div className="stat">
              <BookOpen size={20} />
              <span>{videos.length} Videos</span>
            </div>
            <div className="stat">
              <Play size={20} />
              <span>{watchedVideos.length} Watched</span>
            </div>
            <div className="stat">
              <Star size={20} />
              <span>{likedVideos.length} Liked</span>
            </div>
          </div>
        </div>

        <div className="learn-filters">
          <div className="filter-group">
            <label>
              <Filter size={16} />
              Level
            </label>
            <select 
              value={selectedLevel} 
              onChange={(e) => setSelectedLevel(e.target.value)}
            >
              {levels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <label>
              <Filter size={16} />
              Topic
            </label>
            <select 
              value={selectedTopic} 
              onChange={(e) => setSelectedTopic(e.target.value)}
            >
              {topics.map(topic => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="content-grid">
          {filteredContent.map(item => (
            <div key={item.id} className="content-card">
              <div className="card-thumbnail">
                <img 
                  src={item.thumbnail} 
                  alt={item.title}
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE4MCIgdmlld0JveD0iMCAwIDMyMCAxODAiIGZpbGw9Im5vbGUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTgwIiBmaWxsPSIjMjUyQTI5Ii8+CjxwYXRoIGQ9Ik0xMzAgODBMMTcwIDEwMEwxMzAgMTIwVjgwWiIgZmlsbD0iIzAwRTY3NiIvPgo8L3N2Zz4K';
                  }}
                />
                <div className="duration-badge">
                  <Clock size={12} />
                  {item.duration}
                </div>
                <div className="play-overlay">
                  <Play size={32} />
                </div>
              </div>

              <div className="card-content">
                <div className="card-header">
                  <h3>{item.title}</h3>
                  <div className="card-badges">
                    <span 
                      className="level-badge"
                      style={{ backgroundColor: getLevelColor(item.level) }}
                    >
                      {item.level}
                    </span>
                    <span className="topic-badge">{item.topic}</span>
                  </div>
                </div>

                <p className="card-description">{item.description}</p>

                <div className="card-actions">
                  <a 
                    href={item.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    onClick={(e) => {
                      e.preventDefault();
                      window.open(item.url, '_blank', 'noopener,noreferrer');
                    }}
                  >
                    <Play size={16} />
                    Watch Video
                  </a>
                  
                  <div className="action-buttons">
                    <button
                      onClick={() => toggleWatched(item.id)}
                      className={`action-btn ${watchedVideos.includes(item.id) ? 'active' : ''}`}
                      title={watchedVideos.includes(item.id) ? 'Mark as unwatched' : 'Mark as watched'}
                    >
                      <BookOpen size={16} />
                    </button>
                    
                    <button
                      onClick={() => toggleLiked(item.id)}
                      className={`action-btn ${likedVideos.includes(item.id) ? 'active liked' : ''}`}
                      title={likedVideos.includes(item.id) ? 'Unlike' : 'Like'}
                    >
                      <Star size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredContent.length === 0 && (
          <div className="no-content">
            <BookOpen size={48} />
            <h3>No content found</h3>
            <p>Try adjusting your filters to see more learning materials</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Learn;
