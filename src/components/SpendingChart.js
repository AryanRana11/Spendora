import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Doughnut, Line, Bar } from 'react-chartjs-2';
import { BarChart3, PieChart, TrendingUp } from 'lucide-react';
import './SpendingChart.css';

ChartJS.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

const SpendingChart = ({ transactions }) => {
  const [activeChart, setActiveChart] = useState('category');
  const [chartData, setChartData] = useState({});

  useEffect(() => {
    generateChartData();
  }, [transactions, activeChart]);

  const generateChartData = () => {
    if (!transactions || transactions.length === 0) {
      setChartData({});
      return;
    }

    switch (activeChart) {
      case 'category':
        setChartData(generateCategoryData());
        break;
      case 'trend':
        setChartData(generateTrendData());
        break;
      case 'monthly':
        setChartData(generateMonthlyData());
        break;
      default:
        setChartData({});
    }
  };

  const generateCategoryData = () => {
    const categoryTotals = transactions.reduce((acc, transaction) => {
      if (transaction.type === 'debit') {
        acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount;
      }
      return acc;
    }, {});

    const colors = [
      '#00E676', '#00C853', '#4CAF50', '#8BC34A', '#CDDC39', '#FFC107'
    ];

    return {
      labels: Object.keys(categoryTotals),
      datasets: [{
        data: Object.values(categoryTotals),
        backgroundColor: colors.slice(0, Object.keys(categoryTotals).length),
        borderColor: '#0B0F0E',
        borderWidth: 2
      }]
    };
  };

  const generateTrendData = () => {
    const dailyTotals = {};
    
    transactions.forEach(transaction => {
      if (transaction.type === 'debit') {
        const date = transaction.date;
        dailyTotals[date] = (dailyTotals[date] || 0) + transaction.amount;
      }
    });

    const sortedDates = Object.keys(dailyTotals).sort();
    const last30Days = sortedDates.slice(-30);

    return {
      labels: last30Days.map(date => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
      datasets: [{
        label: 'Daily Spending',
        data: last30Days.map(date => dailyTotals[date] || 0),
        borderColor: '#00E676',
        backgroundColor: 'rgba(0, 230, 118, 0.1)',
        tension: 0.4,
        fill: true
      }]
    };
  };

  const generateMonthlyData = () => {
    const categoryTotals = transactions.reduce((acc, transaction) => {
      if (transaction.type === 'debit') {
        acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount;
      }
      return acc;
    }, {});

    return {
      labels: Object.keys(categoryTotals),
      datasets: [{
        label: 'Amount Spent (₹)',
        data: Object.values(categoryTotals),
        backgroundColor: '#00E676',
        borderColor: '#00C853',
        borderWidth: 1
      }]
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: activeChart === 'category' ? 'bottom' : 'top',
        labels: {
          color: '#FFFFFF',
          padding: 20,
          usePointStyle: true
        }
      },
      tooltip: {
        backgroundColor: '#252A29',
        titleColor: '#FFFFFF',
        bodyColor: '#B0BEC5',
        borderColor: '#37474F',
        borderWidth: 1,
        callbacks: {
          label: function(context) {
            if (activeChart === 'category') {
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((context.parsed / total) * 100).toFixed(1);
              return `${context.label}: ₹${context.parsed.toLocaleString()} (${percentage}%)`;
            }
            return `₹${context.parsed.toLocaleString()}`;
          }
        }
      }
    },
    scales: activeChart !== 'category' ? {
      x: {
        ticks: { color: '#B0BEC5' },
        grid: { color: '#37474F' }
      },
      y: {
        ticks: { 
          color: '#B0BEC5',
          callback: function(value) {
            return '₹' + value.toLocaleString();
          }
        },
        grid: { color: '#37474F' }
      }
    } : {}
  };

  const renderChart = () => {
    if (!chartData.labels || chartData.labels.length === 0) {
      return (
        <div className="chart-empty">
          <PieChart size={48} />
          <p>No spending data available</p>
          <span>Upload transactions to see your spending patterns</span>
        </div>
      );
    }

    switch (activeChart) {
      case 'category':
        return <Doughnut data={chartData} options={chartOptions} />;
      case 'trend':
        return <Line data={chartData} options={chartOptions} />;
      case 'monthly':
        return <Bar data={chartData} options={chartOptions} />;
      default:
        return null;
    }
  };

  return (
    <div className="spending-chart">
      <div className="chart-header">
        <h2>Spending Analysis</h2>
        <div className="chart-tabs">
          <button
            className={`chart-tab ${activeChart === 'category' ? 'active' : ''}`}
            onClick={() => setActiveChart('category')}
          >
            <PieChart size={16} />
            Categories
          </button>
          <button
            className={`chart-tab ${activeChart === 'trend' ? 'active' : ''}`}
            onClick={() => setActiveChart('trend')}
          >
            <TrendingUp size={16} />
            Trend
          </button>
          <button
            className={`chart-tab ${activeChart === 'monthly' ? 'active' : ''}`}
            onClick={() => setActiveChart('monthly')}
          >
            <BarChart3 size={16} />
            Breakdown
          </button>
        </div>
      </div>

      <div className="chart-container">
        {renderChart()}
      </div>

      {chartData.labels && chartData.labels.length > 0 && (
        <div className="chart-insights">
          <h3>Quick Insights</h3>
          <div className="insights-grid">
            <div className="insight-item">
              <span className="insight-label">Top Category</span>
              <span className="insight-value">
                {activeChart === 'category' && chartData.labels.length > 0
                  ? chartData.labels[chartData.datasets[0].data.indexOf(Math.max(...chartData.datasets[0].data))]
                  : 'N/A'
                }
              </span>
            </div>
            <div className="insight-item">
              <span className="insight-label">Total Transactions</span>
              <span className="insight-value">{transactions.filter(t => t.type === 'debit').length}</span>
            </div>
            <div className="insight-item">
              <span className="insight-label">Avg. Transaction</span>
              <span className="insight-value">
                ₹{Math.round(transactions.filter(t => t.type === 'debit').reduce((sum, t) => sum + t.amount, 0) / transactions.filter(t => t.type === 'debit').length || 0).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SpendingChart;
