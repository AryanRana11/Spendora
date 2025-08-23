import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { TrendingUp, Shield, Brain, Zap } from 'lucide-react';
import './Landing.css';

const Landing = () => {
  const { user } = useAuth();

  return (
    <div className="landing">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Unlock the <span className="emerald-text">Emerald</span> wisdom,<br />
                master <span className="emerald-text">Pandora's paradox</span> of spending
              </h1>
              <p className="hero-description">
                SPENDORA is your AI finance coach that transforms spending chaos into emerald clarity. 
                Every financial choice opens a box of consequences—let our Oracle guide you to wisdom.
              </p>
              <div className="hero-actions">
                {user ? (
                  <>
                    <Link to="/dashboard" className="btn btn-primary btn-lg">
                      View Dashboard
                    </Link>
                    <Link to="/upload" className="btn btn-secondary btn-lg">
                      Upload Data
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/create-account" className="btn btn-primary btn-lg">
                      Start Your Journey
                    </Link>
                    <Link to="/learn" className="btn btn-secondary btn-lg">
                      Learn More
                    </Link>
                  </>
                )}
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-image">
                <div className="emerald-orb">
                  <div className="orb-core"></div>
                  <div className="orb-ring ring-1"></div>
                  <div className="orb-ring ring-2"></div>
                  <div className="orb-ring ring-3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">The Emerald Oracle's Powers</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <TrendingUp size={32} />
              </div>
              <h3>Smart Tracking</h3>
              <p>Upload bank statements or enter data manually. Our AI categorizes and analyzes your spending patterns with emerald precision.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Brain size={32} />
              </div>
              <h3>AI Coach Guidance</h3>
              <p>Spendora, your personal Oracle, provides contextual advice based on your spending habits and financial goals.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Shield size={32} />
              </div>
              <h3>Budget Alerts</h3>
              <p>Get warned at 80% budget usage. Every spending choice has consequences—we help you see them before it's too late.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Zap size={32} />
              </div>
              <h3>Instant Insights</h3>
              <p>Visual charts and trends reveal the hidden patterns in your financial behavior. Transform chaos into clarity.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to unlock your financial wisdom?</h2>
            <p>Join thousands who've mastered Pandora's paradox with SPENDORA's guidance</p>
            {!user && (
              <div className="cta-actions">
                <Link to="/create-account" className="btn btn-primary btn-lg">
                  Create Account
                </Link>
                <Link to="/login" className="btn btn-secondary btn-lg">
                  Sign In
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
