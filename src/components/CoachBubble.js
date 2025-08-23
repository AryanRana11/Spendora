import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLocation } from 'react-router-dom';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import './CoachBubble.css';

const CoachBubble = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'coach',
      content: "Welcome to SPENDORA! I'm your Emerald Oracle, here to guide you through the paradox of spending. How can I help you achieve financial clarity today?",
      timestamp: new Date().toISOString()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  // Hide on landing page or if user not authenticated
  if (!user || location.pathname === '/') {
    return null;
  }

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: message,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setMessage('');
    setIsLoading(true);

    // Simulate AI response - replace with actual Gemini API call
    setTimeout(() => {
      const coachResponse = {
        id: Date.now() + 1,
        type: 'coach',
        content: generateCoachResponse(message),
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, coachResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const generateCoachResponse = (userMessage) => {
    const responses = [
      "I see you're exploring your financial journey. Remember, every spending choice opens Pandora's box of consequences. Let's make wise decisions together.",
      "Your emerald wisdom is growing! Based on your spending patterns, I recommend focusing on your top expense categories first.",
      "The path to financial clarity requires patience and insight. What specific area would you like to improve?",
      "Like emeralds forming under pressure, your financial discipline will strengthen with consistent choices. What's your biggest spending challenge?",
      "I notice patterns in your data that suggest opportunities for growth. Would you like me to analyze your recent transactions?"
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  return (
    <div className="coach-bubble-container">
      {isOpen && (
        <div className="coach-chat">
          <div className="coach-header">
            <div className="coach-info">
              <Sparkles className="coach-icon" size={20} />
              <div>
                <h4>Spendora</h4>
                <span>Your Emerald Oracle</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="close-btn">
              <X size={18} />
            </button>
          </div>

          <div className="coach-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`message ${msg.type}`}>
                <div className="message-content">
                  {msg.content}
                </div>
                <div className="message-time">
                  {new Date(msg.timestamp).toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="message coach">
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSendMessage} className="coach-input">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask Spendora for guidance..."
              disabled={isLoading}
            />
            <button type="submit" disabled={!message.trim() || isLoading}>
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      <button 
        className="coach-bubble"
        onClick={() => setIsOpen(!isOpen)}
      >
        <MessageCircle size={24} />
        <div className="pulse-ring"></div>
      </button>
    </div>
  );
};

export default CoachBubble;
