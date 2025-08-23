import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Github, Twitter, Star } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const [feedback, setFeedback] = useState({ rating: 0, message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleQuickFeedback = (e) => {
    e.preventDefault();
    if (feedback.rating > 0) {
      // Save feedback to localStorage for demo
      const existingFeedback = JSON.parse(localStorage.getItem('spendora_feedback') || '[]');
      existingFeedback.push({
        ...feedback,
        timestamp: new Date().toISOString(),
        id: Date.now()
      });
      localStorage.setItem('spendora_feedback', JSON.stringify(existingFeedback));
      
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFeedback({ rating: 0, message: '' });
      }, 3000);
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Quick Feedback</h3>
            <form onSubmit={handleQuickFeedback} className="quick-feedback-form">
              <div className="rating-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`star ${feedback.rating >= star ? 'active' : ''}`}
                    onClick={() => setFeedback({ ...feedback, rating: star })}
                  >
                    <Star size={20} />
                  </button>
                ))}
              </div>
              <textarea
                placeholder="Quick thoughts..."
                value={feedback.message}
                onChange={(e) => setFeedback({ ...feedback, message: e.target.value })}
                rows="2"
                className="feedback-textarea"
              />
              <button 
                type="submit" 
                className="btn btn-primary btn-sm"
                disabled={feedback.rating === 0}
              >
                {submitted ? '✓ Thank you!' : 'Send Feedback'}
              </button>
            </form>
          </div>

          <div className="footer-section">
            <h3>Contact Team ParaX</h3>
            <div className="contact-links">
              <a href="mailto:team@parax.dev" className="contact-link">
                <Mail size={16} />
                team@parax.dev
              </a>
              <a href="https://github.com/parax" className="contact-link">
                <Github size={16} />
                GitHub
              </a>
              <a href="https://twitter.com/parax_dev" className="contact-link">
                <Twitter size={16} />
                @parax_dev
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Navigation</h3>
            <div className="footer-links">
              <Link to="/learn">Learn</Link>
              <Link to="/feedback">Feedback</Link>
              <Link to="/dashboard">Dashboard</Link>
            </div>
          </div>

          <div className="footer-section">
            <h3>Legal</h3>
            <div className="footer-links">
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms of Service</a>
              <a href="/disclaimer">Disclaimer</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-brand">
            <span className="emerald-text">SPENDORA</span> - Unlock emerald wisdom, master Pandora's paradox of spending
          </div>
          <div className="footer-copyright">
            © 2025 Team ParaX. Educational budgeting tool - not investment advice.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
