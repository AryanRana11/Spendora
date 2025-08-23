import React, { useState, useEffect } from 'react';
import { Star, Send, MessageSquare, Award, CheckCircle } from 'lucide-react';
import './Feedback.css';

const Feedback = () => {
  const [formData, setFormData] = useState({
    rating: 0,
    category: '',
    message: '',
    email: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [emeraldsCollected, setEmeraldsCollected] = useState(0);
  const [feedbackHistory, setFeedbackHistory] = useState([]);

  const categories = [
    'General Feedback',
    'Bug Report',
    'Feature Request',
    'User Experience',
    'Performance',
    'Content Suggestion'
  ];

  useEffect(() => {
    // Load feedback history and emerald count
    const history = JSON.parse(localStorage.getItem('spendora_feedback') || '[]');
    setFeedbackHistory(history);
    setEmeraldsCollected(history.length);
  }, []);

  const handleRatingClick = (rating) => {
    setFormData({ ...formData, rating });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.rating === 0) {
      alert('Please provide a rating');
      return;
    }

    // Save feedback
    const newFeedback = {
      ...formData,
      id: Date.now(),
      timestamp: new Date().toISOString()
    };

    const updatedHistory = [...feedbackHistory, newFeedback];
    localStorage.setItem('spendora_feedback', JSON.stringify(updatedHistory));
    
    setFeedbackHistory(updatedHistory);
    setEmeraldsCollected(updatedHistory.length);
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        rating: 0,
        category: '',
        message: '',
        email: ''
      });
    }, 3000);
  };

  const getRatingText = (rating) => {
    const texts = {
      1: 'Poor',
      2: 'Fair',
      3: 'Good',
      4: 'Very Good',
      5: 'Excellent'
    };
    return texts[rating] || '';
  };

  return (
    <div className="feedback-page">
      <div className="container">
        <div className="feedback-header">
          <h1>Share Your Feedback</h1>
          <p>Help us improve SPENDORA with your valuable insights and suggestions</p>
        </div>

        <div className="feedback-content">
          <div className="feedback-form-section">
            {submitted ? (
              <div className="success-message">
                <div className="success-icon">
                  <CheckCircle size={48} />
                </div>
                <h2>Thank You!</h2>
                <p>Your feedback has been received and an Emerald has been added to your collection.</p>
                <div className="emerald-reward">
                  <Award size={24} />
                  <span>+1 Emerald Collected!</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="feedback-form">
                <div className="form-section">
                  <h3>Rate Your Experience</h3>
                  <div className="rating-section">
                    <div className="stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className={`star ${formData.rating >= star ? 'active' : ''}`}
                          onClick={() => handleRatingClick(star)}
                        >
                          <Star size={32} />
                        </button>
                      ))}
                    </div>
                    {formData.rating > 0 && (
                      <p className="rating-text">
                        {getRatingText(formData.rating)} ({formData.rating}/5)
                      </p>
                    )}
                  </div>
                </div>

                <div className="form-section">
                  <label htmlFor="category" className="form-label">
                    Feedback Category
                  </label>
                  <select
                    id="category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="form-input"
                    required
                  >
                    <option value="">Select a category</option>
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-section">
                  <label htmlFor="message" className="form-label">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="form-textarea"
                    rows="6"
                    placeholder="Share your thoughts, suggestions, or report any issues..."
                    required
                  />
                </div>

                <div className="form-section">
                  <label htmlFor="email" className="form-label">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="form-input"
                    placeholder="your.email@example.com"
                  />
                  <p className="form-hint">
                    Provide your email if you'd like us to follow up on your feedback
                  </p>
                </div>

                <button type="submit" className="btn btn-primary btn-full">
                  <Send size={16} />
                  Submit Feedback
                </button>
              </form>
            )}
          </div>

          <div className="feedback-sidebar">
            <div className="emerald-counter">
              <div className="counter-header">
                <Award size={24} />
                <h3>Emeralds Collected</h3>
              </div>
              <div className="counter-value">
                {emeraldsCollected}
              </div>
              <p>Thank you for helping us improve!</p>
            </div>

            <div className="contact-info">
              <h3>Get in Touch</h3>
              <div className="contact-methods">
                <div className="contact-item">
                  <MessageSquare size={20} />
                  <div>
                    <h4>Team ParaX</h4>
                    <p>team@parax.dev</p>
                  </div>
                </div>
                <div className="contact-item">
                  <Star size={20} />
                  <div>
                    <h4>Follow Us</h4>
                    <p>@parax_dev on social media</p>
                  </div>
                </div>
              </div>
            </div>

            {feedbackHistory.length > 0 && (
              <div className="feedback-history">
                <h3>Your Recent Feedback</h3>
                <div className="history-list">
                  {feedbackHistory.slice(-3).reverse().map(feedback => (
                    <div key={feedback.id} className="history-item">
                      <div className="history-rating">
                        {[...Array(feedback.rating)].map((_, i) => (
                          <Star key={i} size={12} className="filled" />
                        ))}
                      </div>
                      <p>{feedback.category}</p>
                      <span>{new Date(feedback.timestamp).toLocaleDateString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
