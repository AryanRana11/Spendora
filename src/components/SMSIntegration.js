import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Shield, CheckCircle, AlertTriangle } from 'lucide-react';
import './SMSIntegration.css';

const SMSIntegration = ({ onTransactionsFound }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [smsPermission, setSmsPermission] = useState(false);
  const [parsedTransactions, setParsedTransactions] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Check if SMS integration is already set up
    const savedPhone = localStorage.getItem('spendora_sms_phone');
    const savedPermission = localStorage.getItem('spendora_sms_permission');
    
    if (savedPhone && savedPermission === 'granted') {
      setPhoneNumber(savedPhone);
      setIsConnected(true);
      setSmsPermission(true);
    }
  }, []);

  const validatePhoneNumber = (phone) => {
    const phoneRegex = /^[+]?[1-9]\d{1,14}$/;
    return phoneRegex.test(phone.replace(/\s+/g, ''));
  };

  const handlePhoneSubmit = async () => {
    if (!validatePhoneNumber(phoneNumber)) {
      setErrors({ phone: 'Please enter a valid phone number' });
      return;
    }

    setIsConnecting(true);
    setErrors({});

    try {
      // Simulate SMS API connection
      await simulateSMSConnection(phoneNumber);
      
      setIsConnected(true);
      setSmsPermission(true);
      localStorage.setItem('spendora_sms_phone', phoneNumber);
      localStorage.setItem('spendora_sms_permission', 'granted');
      
      // Start monitoring for SMS
      startSMSMonitoring();
      
    } catch (error) {
      setErrors({ connection: 'Failed to connect SMS service. Please try again.' });
    } finally {
      setIsConnecting(false);
    }
  };

  const simulateSMSConnection = (phone) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate API call success/failure
        if (phone.length >= 10) {
          resolve({ status: 'connected', phone });
        } else {
          reject(new Error('Invalid phone number'));
        }
      }, 2000);
    });
  };

  const startSMSMonitoring = () => {
    // Simulate finding bank SMS messages
    const mockBankSMS = [
      {
        id: 1,
        sender: 'HDFC Bank',
        message: 'Dear Customer, Rs.250.00 debited from A/c **1234 on 23-Aug-25 at Coffee Shop. Avl Bal: Rs.15,750.00',
        timestamp: new Date().toISOString(),
        parsed: {
          amount: 250.00,
          type: 'debit',
          merchant: 'Coffee Shop',
          date: '2025-08-23',
          category: 'Food & Dining'
        }
      },
      {
        id: 2,
        sender: 'SBI Bank',
        message: 'A/c **5678 debited with Rs.1200.00 on 23-Aug-25 for SWIGGY PAYMENT. Available Balance Rs.24,800.00',
        timestamp: new Date().toISOString(),
        parsed: {
          amount: 1200.00,
          type: 'debit',
          merchant: 'Swiggy',
          date: '2025-08-23',
          category: 'Food & Dining'
        }
      }
    ];

    setTimeout(() => {
      setParsedTransactions(mockBankSMS);
      if (onTransactionsFound) {
        onTransactionsFound(mockBankSMS.map(sms => sms.parsed));
      }
    }, 3000);
  };

  const parseBankSMS = (smsText) => {
    // Bank SMS parsing patterns
    const patterns = {
      amount: /Rs\.?(\d+(?:,\d+)*(?:\.\d{2})?)/i,
      merchant: /(?:at|for|to)\s+([A-Z\s]+?)(?:\s+on|\s+\.|$)/i,
      type: /(debited|credited|debit|credit)/i,
      date: /(\d{1,2}-\w{3}-\d{2,4})/i
    };

    const result = {};
    
    // Extract amount
    const amountMatch = smsText.match(patterns.amount);
    if (amountMatch) {
      result.amount = parseFloat(amountMatch[1].replace(/,/g, ''));
    }

    // Extract merchant
    const merchantMatch = smsText.match(patterns.merchant);
    if (merchantMatch) {
      result.merchant = merchantMatch[1].trim();
    }

    // Extract transaction type
    const typeMatch = smsText.match(patterns.type);
    if (typeMatch) {
      result.type = typeMatch[1].toLowerCase().includes('debit') ? 'debit' : 'credit';
    }

    // Extract date
    const dateMatch = smsText.match(patterns.date);
    if (dateMatch) {
      result.date = dateMatch[1];
    }

    // Categorize based on merchant
    if (result.merchant) {
      result.category = categorizeMerchant(result.merchant);
    }

    return result;
  };

  const categorizeMerchant = (merchant) => {
    const categories = {
      'Food & Dining': ['swiggy', 'zomato', 'restaurant', 'cafe', 'coffee', 'pizza', 'burger'],
      'Transportation': ['uber', 'ola', 'metro', 'bus', 'taxi', 'petrol', 'fuel'],
      'Shopping': ['amazon', 'flipkart', 'mall', 'store', 'shop', 'market'],
      'Entertainment': ['movie', 'cinema', 'netflix', 'spotify', 'game'],
      'Healthcare': ['hospital', 'pharmacy', 'doctor', 'medical', 'clinic'],
      'Utilities': ['electricity', 'water', 'gas', 'internet', 'mobile', 'recharge']
    };

    const merchantLower = merchant.toLowerCase();
    
    for (const [category, keywords] of Object.entries(categories)) {
      if (keywords.some(keyword => merchantLower.includes(keyword))) {
        return category;
      }
    }
    
    return 'Other';
  };

  const disconnectSMS = () => {
    setIsConnected(false);
    setSmsPermission(false);
    setPhoneNumber('');
    setParsedTransactions([]);
    localStorage.removeItem('spendora_sms_phone');
    localStorage.removeItem('spendora_sms_permission');
  };

  return (
    <div className="sms-integration">
      <div className="sms-header">
        <MessageCircle size={24} />
        <div>
          <h3>SMS Bank Integration</h3>
          <p>Automatically track expenses from bank SMS notifications</p>
        </div>
      </div>

      {!isConnected ? (
        <div className="sms-setup">
          <div className="privacy-notice">
            <Shield size={20} />
            <div>
              <h4>Privacy & Security</h4>
              <ul>
                <li>SMS data is processed locally and encrypted</li>
                <li>Only bank transaction messages are analyzed</li>
                <li>No personal messages are stored or shared</li>
                <li>You can disconnect anytime</li>
              </ul>
            </div>
          </div>

          <div className="phone-input">
            <label>Phone Number</label>
            <div className="input-group">
              <Phone size={20} />
              <input
                type="tel"
                placeholder="+91 9876543210"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className={errors.phone ? 'error' : ''}
              />
            </div>
            {errors.phone && <div className="error-message">{errors.phone}</div>}
            {errors.connection && <div className="error-message">{errors.connection}</div>}
          </div>

          <button 
            onClick={handlePhoneSubmit}
            disabled={isConnecting || !phoneNumber}
            className="btn btn-primary"
          >
            {isConnecting ? 'Connecting...' : 'Connect SMS Integration'}
          </button>
        </div>
      ) : (
        <div className="sms-connected">
          <div className="connection-status">
            <CheckCircle size={20} />
            <div>
              <h4>SMS Integration Active</h4>
              <p>Connected to {phoneNumber}</p>
            </div>
            <button onClick={disconnectSMS} className="btn btn-secondary btn-sm">
              Disconnect
            </button>
          </div>

          {parsedTransactions.length > 0 && (
            <div className="parsed-transactions">
              <h4>Recent Bank SMS Transactions</h4>
              <div className="transaction-list">
                {parsedTransactions.map(sms => (
                  <div key={sms.id} className="transaction-item">
                    <div className="transaction-info">
                      <div className="sender">{sms.sender}</div>
                      <div className="merchant">{sms.parsed.merchant}</div>
                      <div className="category">{sms.parsed.category}</div>
                    </div>
                    <div className="amount">₹{sms.parsed.amount}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="sms-info">
        <AlertTriangle size={16} />
        <p><strong>Note:</strong> This feature requires SMS API integration. In production, use services like Twilio or implement as a mobile app with SMS permissions.</p>
      </div>
    </div>
  );
};

export default SMSIntegration;
