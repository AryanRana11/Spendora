import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Upload as UploadIcon, FileText, DollarSign, AlertTriangle, Check, X } from 'lucide-react';
import ConsentModal from '../components/ConsentModal';
import SMSIntegration from '../components/SMSIntegration';
import './Upload.css';

const Upload = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [budget, setBudget] = useState('');
  const [file, setFile] = useState(null);
  const [showConsent, setShowConsent] = useState(false);
  const [consentGiven, setConsentGiven] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [errors, setErrors] = useState({});
  const [manualCashEntries, setManualCashEntries] = useState([]);
  const [newCashEntry, setNewCashEntry] = useState({
    date: '',
    description: '',
    amount: '',
    category: 'Other'
  });

  useEffect(() => {
    // Check if user already has budget set
    const existingBudget = localStorage.getItem('spendora_budget');
    if (existingBudget) {
      setBudget(JSON.parse(existingBudget).amount);
    }
    
    // Load existing manual cash entries
    const existingCashEntries = localStorage.getItem('spendora_cash_entries');
    if (existingCashEntries) {
      setManualCashEntries(JSON.parse(existingCashEntries));
    }
  }, []);

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Validate file type
      const allowedTypes = ['application/pdf', 'text/csv', 'image/jpeg', 'image/png', 'image/jpg'];
      if (!allowedTypes.includes(selectedFile.type)) {
        setErrors({ file: 'Please select a PDF, CSV, or image file' });
        return;
      }
      
      // Validate file size (10MB max)
      if (selectedFile.size > 10 * 1024 * 1024) {
        setErrors({ file: 'File size must be less than 10MB' });
        return;
      }

      setFile(selectedFile);
      setErrors({});
      setShowConsent(true);
    }
  };

  const handleConsentAccept = () => {
    setConsentGiven(true);
    setShowConsent(false);
    parseFile();
  };

  const handleConsentDecline = () => {
    setShowConsent(false);
    setFile(null);
    setConsentGiven(false);
  };

  const parseFile = async () => {
    if (!file) return;

    setParsing(true);
    
    try {
      // Simulate file parsing - replace with actual parsing logic
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock parsed transactions
      const mockTransactions = [
        {
          id: 1,
          date: '2025-01-15',
          merchant: 'Swiggy',
          description: 'Food delivery',
          category: 'Food',
          amount: 450,
          type: 'debit'
        },
        {
          id: 2,
          date: '2025-01-14',
          merchant: 'Metro Station',
          description: 'Transport',
          category: 'Transport',
          amount: 50,
          type: 'debit'
        },
        {
          id: 3,
          date: '2025-01-13',
          merchant: 'Amazon',
          description: 'Online shopping',
          category: 'Shopping',
          amount: 1200,
          type: 'debit'
        }
      ];
      
      setTransactions(mockTransactions);
      setStep(2);
    } catch (error) {
      setErrors({ parsing: 'Failed to parse file. Please try again.' });
    } finally {
      setParsing(false);
    }
  };

  const handleBudgetSubmit = (e) => {
    e.preventDefault();
    
    if (!budget || budget <= 0) {
      setErrors({ budget: 'Please enter a valid monthly budget' });
      return;
    }

    // Save budget
    const budgetData = {
      amount: parseFloat(budget),
      month: new Date().toISOString().slice(0, 7),
      createdAt: new Date().toISOString()
    };
    localStorage.setItem('spendora_budget', JSON.stringify(budgetData));

    // Save transactions if any
    if (transactions.length > 0) {
      localStorage.setItem('spendora_transactions', JSON.stringify(transactions));
    }

    navigate('/dashboard');
  };

  const updateTransaction = (id, field, value) => {
    setTransactions(prev => 
      prev.map(t => t.id === id ? { ...t, [field]: value } : t)
    );
  };

  const removeTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const addCashEntry = () => {
    if (!newCashEntry.date || !newCashEntry.description || !newCashEntry.amount) {
      setErrors({ cash: 'Please fill in all cash entry fields' });
      return;
    }

    const cashEntry = {
      id: Date.now(),
      date: newCashEntry.date,
      merchant: 'Cash Payment',
      description: newCashEntry.description,
      category: newCashEntry.category,
      amount: parseFloat(newCashEntry.amount),
      type: 'debit'
    };

    const updatedEntries = [...manualCashEntries, cashEntry];
    setManualCashEntries(updatedEntries);
    localStorage.setItem('spendora_cash_entries', JSON.stringify(updatedEntries));

    setNewCashEntry({
      date: '',
      description: '',
      amount: '',
      category: 'Other'
    });
    setErrors({});
  };

  const removeCashEntry = (id) => {
    const updatedEntries = manualCashEntries.filter(entry => entry.id !== id);
    setManualCashEntries(updatedEntries);
    localStorage.setItem('spendora_cash_entries', JSON.stringify(updatedEntries));
  };

  const handleSMSTransactions = (smsTransactions) => {
    // Convert SMS transactions to the same format as manual entries
    const formattedTransactions = smsTransactions.map(sms => ({
      id: Date.now() + Math.random(),
      date: sms.date,
      merchant: sms.merchant || 'SMS Transaction',
      description: `${sms.merchant} - Auto from SMS`,
      category: sms.category || 'Other',
      amount: sms.amount,
      type: sms.type || 'debit',
      source: 'sms'
    }));

    // Add to transactions list
    setTransactions(prev => [...prev, ...formattedTransactions]);
    
    // Also save to localStorage for persistence
    const existingTransactions = JSON.parse(localStorage.getItem('spendora_transactions') || '[]');
    const updatedTransactions = [...existingTransactions, ...formattedTransactions];
    localStorage.setItem('spendora_transactions', JSON.stringify(updatedTransactions));
  };

  return (
    <div className="upload-page">
      <div className="container">
        <div className="upload-header">
          <h1>Set Up Your Financial Tracking</h1>
          <p>Upload your bank statement or set your budget to begin your journey with Spendora</p>
        </div>

        <div className="upload-steps">
          <div className={`step ${step >= 1 ? 'active' : ''}`}>
            <div className="step-number">1</div>
            <span>Upload Data (Optional)</span>
          </div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>
            <div className="step-number">2</div>
            <span>Set Budget (Required)</span>
          </div>
        </div>

        {step === 1 && (
          <div className="upload-content">
            <div className="upload-section">
              <h2>Upload Financial Data</h2>
              <p>Upload your bank statement, passbook, or CSV file to automatically track your expenses</p>
              
              <div className="file-upload">
                <input
                  type="file"
                  id="file-input"
                  accept=".pdf,.csv,.jpg,.jpeg,.png"
                  onChange={handleFileSelect}
                  style={{ display: 'none' }}
                />
                <label htmlFor="file-input" className="file-upload-area">
                  <UploadIcon size={48} />
                  <h3>Drop your file here or click to browse</h3>
                  <p>Supports PDF, CSV, and image files (max 10MB)</p>
                </label>
                {errors.file && <div className="form-error">{errors.file}</div>}
              </div>

              {file && !parsing && (
                <div className="file-selected">
                  <FileText size={20} />
                  <span>{file.name}</span>
                  <button onClick={() => setFile(null)} className="remove-file">
                    <X size={16} />
                  </button>
                </div>
              )}

              {parsing && (
                <div className="parsing-status">
                  <div className="spinner"></div>
                  <p>Parsing your file and categorizing transactions...</p>
                </div>
              )}

              {errors.parsing && (
                <div className="alert alert-error">
                  {errors.parsing}
                </div>
              )}

              <div className="manual-cash-section">
                <h3>Manual Cash Spending Entry</h3>
                <p>Add cash transactions that don't appear in your bank statements</p>
                
                <div className="cash-entry-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Date</label>
                      <input
                        type="date"
                        value={newCashEntry.date}
                        onChange={(e) => setNewCashEntry({...newCashEntry, date: e.target.value})}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label>Description</label>
                      <input
                        type="text"
                        placeholder="e.g., Coffee, Lunch, Groceries"
                        value={newCashEntry.description}
                        onChange={(e) => setNewCashEntry({...newCashEntry, description: e.target.value})}
                        className="form-input"
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>Amount (₹)</label>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={newCashEntry.amount}
                        onChange={(e) => setNewCashEntry({...newCashEntry, amount: e.target.value})}
                        className="form-input"
                        min="0"
                        step="0.01"
                      />
                    </div>
                    <div className="form-group">
                      <label>Category</label>
                      <select
                        value={newCashEntry.category}
                        onChange={(e) => setNewCashEntry({...newCashEntry, category: e.target.value})}
                        className="form-input"
                      >
                        <option value="Food & Dining">Food & Dining</option>
                        <option value="Transportation">Transportation</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Entertainment">Entertainment</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                  
                  <button onClick={addCashEntry} className="btn btn-primary">
                    <DollarSign size={16} />
                    Add Cash Entry
                  </button>
                  
                  {errors.cash && <div className="form-error">{errors.cash}</div>}
                </div>

                {manualCashEntries.length > 0 && (
                  <div className="cash-entries-list">
                    <h4>Cash Entries ({manualCashEntries.length})</h4>
                    <div className="cash-entries">
                      {manualCashEntries.map(entry => (
                        <div key={entry.id} className="cash-entry-item">
                          <div className="entry-info">
                            <span className="entry-date">{entry.date}</span>
                            <span className="entry-description">{entry.description}</span>
                            <span className="entry-category">{entry.category}</span>
                          </div>
                          <div className="entry-amount">₹{entry.amount.toFixed(2)}</div>
                          <button 
                            onClick={() => removeCashEntry(entry.id)}
                            className="remove-entry"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <SMSIntegration onTransactionsFound={handleSMSTransactions} />

              <div className="upload-actions">
                <button 
                  onClick={() => setStep(2)} 
                  className="btn btn-secondary"
                >
                  Continue to Budget
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="upload-content">
            {transactions.length > 0 && (
              <div className="transactions-preview">
                <h2>Review Parsed Transactions</h2>
                <p>We've categorized your transactions. You can edit them before saving.</p>
                
                <div className="transactions-table">
                  {transactions.map(transaction => (
                    <div key={transaction.id} className="transaction-row">
                      <div className="transaction-field">
                        <label>Date</label>
                        <input
                          type="date"
                          value={transaction.date}
                          onChange={(e) => updateTransaction(transaction.id, 'date', e.target.value)}
                        />
                      </div>
                      <div className="transaction-field">
                        <label>Merchant</label>
                        <input
                          type="text"
                          value={transaction.merchant}
                          onChange={(e) => updateTransaction(transaction.id, 'merchant', e.target.value)}
                        />
                      </div>
                      <div className="transaction-field">
                        <label>Category</label>
                        <select
                          value={transaction.category}
                          onChange={(e) => updateTransaction(transaction.id, 'category', e.target.value)}
                        >
                          <option value="Food">Food</option>
                          <option value="Transport">Transport</option>
                          <option value="Shopping">Shopping</option>
                          <option value="Entertainment">Entertainment</option>
                          <option value="Bills">Bills</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div className="transaction-field">
                        <label>Amount</label>
                        <input
                          type="number"
                          value={transaction.amount}
                          onChange={(e) => updateTransaction(transaction.id, 'amount', parseFloat(e.target.value))}
                        />
                      </div>
                      <button
                        onClick={() => removeTransaction(transaction.id)}
                        className="remove-transaction"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="budget-section">
              <h2>Set Your Monthly Budget</h2>
              <p>This is required to track your spending and get personalized advice from Spendora</p>
              
              <form onSubmit={handleBudgetSubmit} className="budget-form">
                <div className="form-group">
                  <label htmlFor="budget" className="form-label">
                    <DollarSign size={16} />
                    Monthly Budget (₹)
                  </label>
                  <input
                    type="number"
                    id="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className={`form-input ${errors.budget ? 'error' : ''}`}
                    placeholder="Enter your monthly budget"
                    min="1"
                    step="1"
                    required
                  />
                  {errors.budget && <div className="form-error">{errors.budget}</div>}
                </div>

                <div className="budget-actions">
                  <button type="submit" className="btn btn-primary">
                    <Check size={16} />
                    Complete Setup
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      <ConsentModal
        isOpen={showConsent}
        onAccept={handleConsentAccept}
        onDecline={handleConsentDecline}
        fileName={file?.name}
      />
    </div>
  );
};

export default Upload;
