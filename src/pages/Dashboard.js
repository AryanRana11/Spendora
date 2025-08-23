import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  TrendingUp, 
  AlertTriangle, 
  DollarSign, 
  Calendar,
  Filter,
  Download,
  Plus
} from 'lucide-react';
import BudgetOverview from '../components/BudgetOverview';
import SpendingChart from '../components/SpendingChart';
import TransactionTable from '../components/TransactionTable';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [budget, setBudget] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alertShown, setAlertShown] = useState(false);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = () => {
    try {
      // Load budget
      const budgetData = localStorage.getItem('spendora_budget');
      if (budgetData) {
        setBudget(JSON.parse(budgetData));
      }

      // Load transactions
      const transactionData = localStorage.getItem('spendora_transactions');
      if (transactionData) {
        setTransactions(JSON.parse(transactionData));
      } else {
        // Generate sample data if no transactions exist
        setTransactions(generateSampleTransactions());
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateSampleTransactions = () => {
    const categories = ['Food', 'Transport', 'Shopping', 'Entertainment', 'Bills', 'Other'];
    const merchants = {
      Food: ['Swiggy', 'Zomato', 'McDonald\'s', 'Subway', 'Local Restaurant'],
      Transport: ['Uber', 'Ola', 'Metro', 'Bus Pass', 'Petrol Pump'],
      Shopping: ['Amazon', 'Flipkart', 'Big Bazaar', 'Reliance Digital', 'Local Store'],
      Entertainment: ['Netflix', 'Spotify', 'BookMyShow', 'Gaming', 'Movies'],
      Bills: ['Electricity', 'Internet', 'Mobile', 'Water', 'Gas'],
      Other: ['ATM Withdrawal', 'Bank Charges', 'Medical', 'Miscellaneous']
    };

    const sampleTransactions = [];
    const currentDate = new Date();
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(currentDate);
      date.setDate(date.getDate() - i);
      
      const category = categories[Math.floor(Math.random() * categories.length)];
      const merchantList = merchants[category];
      const merchant = merchantList[Math.floor(Math.random() * merchantList.length)];
      
      let amount;
      switch (category) {
        case 'Food':
          amount = Math.floor(Math.random() * 800) + 100;
          break;
        case 'Transport':
          amount = Math.floor(Math.random() * 300) + 50;
          break;
        case 'Shopping':
          amount = Math.floor(Math.random() * 2000) + 200;
          break;
        case 'Entertainment':
          amount = Math.floor(Math.random() * 500) + 100;
          break;
        case 'Bills':
          amount = Math.floor(Math.random() * 1500) + 500;
          break;
        default:
          amount = Math.floor(Math.random() * 1000) + 100;
      }

      sampleTransactions.push({
        id: i + 1,
        date: date.toISOString().split('T')[0],
        merchant,
        description: `${merchant} transaction`,
        category,
        amount,
        type: 'debit'
      });
    }

    return sampleTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  const calculateSpentAmount = () => {
    return transactions.reduce((total, transaction) => {
      if (transaction.type === 'debit') {
        return total + transaction.amount;
      }
      return total;
    }, 0);
  };

  const calculateSpentPercentage = () => {
    if (!budget || budget.amount === 0) return 0;
    return (calculateSpentAmount() / budget.amount) * 100;
  };

  const shouldShowAlert = () => {
    const percentage = calculateSpentPercentage();
    return percentage >= 80 && !alertShown;
  };

  const handleAlertDismiss = () => {
    setAlertShown(true);
  };

  const exportTransactions = () => {
    const csvContent = [
      ['Date', 'Merchant', 'Category', 'Amount', 'Type'],
      ...transactions.map(t => [t.date, t.merchant, t.category, t.amount, t.type])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `spendora-transactions-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading your financial insights...</p>
      </div>
    );
  }

  if (!budget) {
    return (
      <div className="dashboard-setup">
        <div className="container">
          <div className="setup-card">
            <h1>Welcome to Your Dashboard</h1>
            <p>To get started, please set up your monthly budget and upload your financial data.</p>
            <button 
              onClick={() => navigate('/upload')} 
              className="btn btn-primary"
            >
              <Plus size={16} />
              Set Up Budget
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div className="header-content">
            <h1>Financial Dashboard</h1>
            <p>Welcome back, {user?.name}! Here's your spending overview.</p>
          </div>
          <div className="header-actions">
            <button onClick={exportTransactions} className="btn btn-secondary">
              <Download size={16} />
              Export CSV
            </button>
            <button onClick={() => navigate('/upload')} className="btn btn-primary">
              <Plus size={16} />
              Add Data
            </button>
          </div>
        </div>

        {shouldShowAlert() && (
          <div className="budget-alert">
            <div className="alert-content">
              <AlertTriangle size={24} />
              <div>
                <h3>Budget Alert!</h3>
                <p>You've spent {calculateSpentPercentage().toFixed(1)}% of your monthly budget. Consider reviewing your spending with Spendora.</p>
              </div>
              <button onClick={handleAlertDismiss} className="alert-dismiss">
                ×
              </button>
            </div>
          </div>
        )}

        <div className="dashboard-grid">
          <div className="dashboard-section">
            <BudgetOverview 
              budget={budget}
              spent={calculateSpentAmount()}
              percentage={calculateSpentPercentage()}
            />
          </div>

          <div className="dashboard-section">
            <SpendingChart transactions={transactions} />
          </div>

          <div className="dashboard-section full-width">
            <TransactionTable 
              transactions={transactions}
              onTransactionUpdate={setTransactions}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
