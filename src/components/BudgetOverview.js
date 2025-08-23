import React from 'react';
import { DollarSign, TrendingUp, AlertCircle } from 'lucide-react';
import './BudgetOverview.css';

const BudgetOverview = ({ budget, spent, percentage }) => {
  const remaining = budget ? budget.amount - spent : 0;
  const isOverBudget = percentage > 100;
  const isNearLimit = percentage >= 80;

  const getStatusColor = () => {
    if (isOverBudget) return 'var(--error)';
    if (isNearLimit) return 'var(--warning)';
    return 'var(--emerald-primary)';
  };

  const getStatusText = () => {
    if (isOverBudget) return 'Over Budget';
    if (isNearLimit) return 'Near Limit';
    return 'On Track';
  };

  return (
    <div className="budget-overview">
      <div className="budget-header">
        <h2>Budget Overview</h2>
        <div className={`budget-status ${isOverBudget ? 'over' : isNearLimit ? 'warning' : 'good'}`}>
          {isOverBudget ? <AlertCircle size={16} /> : <TrendingUp size={16} />}
          {getStatusText()}
        </div>
      </div>

      <div className="budget-stats">
        <div className="stat-item">
          <div className="stat-icon">
            <DollarSign size={20} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Monthly Budget</span>
            <span className="stat-value">₹{budget?.amount?.toLocaleString() || '0'}</span>
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-icon spent">
            <TrendingUp size={20} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Total Spent</span>
            <span className="stat-value spent">₹{spent.toLocaleString()}</span>
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-icon remaining">
            <DollarSign size={20} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Remaining</span>
            <span className={`stat-value ${remaining < 0 ? 'negative' : 'positive'}`}>
              ₹{Math.abs(remaining).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      <div className="budget-progress">
        <div className="progress-header">
          <span>Budget Progress</span>
          <span className="progress-percentage">{Math.min(percentage, 100).toFixed(1)}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ 
              width: `${Math.min(percentage, 100)}%`,
              backgroundColor: getStatusColor()
            }}
          ></div>
          {percentage > 100 && (
            <div 
              className="progress-overflow"
              style={{ 
                width: `${Math.min(percentage - 100, 50)}%`
              }}
            ></div>
          )}
        </div>
        <div className="progress-labels">
          <span>₹0</span>
          <span>₹{budget?.amount?.toLocaleString()}</span>
        </div>
      </div>

      {isNearLimit && (
        <div className="budget-warning">
          <AlertCircle size={16} />
          <span>
            {isOverBudget 
              ? `You're ₹${Math.abs(remaining).toLocaleString()} over budget this month`
              : `Only ₹${remaining.toLocaleString()} left in your budget`
            }
          </span>
        </div>
      )}
    </div>
  );
};

export default BudgetOverview;
