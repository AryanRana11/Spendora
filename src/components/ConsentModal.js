import React from 'react';
import { AlertTriangle, Shield, Eye, Lock } from 'lucide-react';
import './ConsentModal.css';

const ConsentModal = ({ isOpen, onAccept, onDecline, fileName }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="consent-modal">
        <div className="consent-header">
          <div className="warning-icon">
            <AlertTriangle size={32} />
          </div>
          <h2>Data Privacy Consent</h2>
        </div>

        <div className="consent-content">
          <div className="file-info">
            <p><strong>You are about to upload:</strong> {fileName}</p>
          </div>

          <div className="warning-message">
            <p>
              <strong>⚠️ You are sharing sensitive financial data.</strong> 
              Please review our data handling practices before proceeding.
            </p>
          </div>

          <div className="privacy-points">
            <div className="privacy-point">
              <Shield size={20} />
              <div>
                <h4>Secure Processing</h4>
                <p>Your data is encrypted during upload and processing</p>
              </div>
            </div>
            <div className="privacy-point">
              <Eye size={20} />
              <div>
                <h4>Limited Access</h4>
                <p>Only you can view your financial information</p>
              </div>
            </div>
            <div className="privacy-point">
              <Lock size={20} />
              <div>
                <h4>Data Control</h4>
                <p>You can delete your data at any time</p>
              </div>
            </div>
          </div>

          <div className="consent-details">
            <h4>What we do with your data:</h4>
            <ul>
              <li>Parse and categorize transactions for analysis</li>
              <li>Generate spending insights and recommendations</li>
              <li>Store data securely with encryption</li>
              <li>Never share with third parties</li>
            </ul>

            <h4>Data retention:</h4>
            <ul>
              <li>Raw files are processed and then deleted</li>
              <li>Processed transaction data is stored for your analysis</li>
              <li>You can request complete data deletion anytime</li>
            </ul>
          </div>

          <div className="consent-links">
            <p>
              By proceeding, you agree to our{' '}
              <a href="/privacy" target="_blank" rel="noopener noreferrer">
                Privacy Policy
              </a>{' '}
              and{' '}
              <a href="/terms" target="_blank" rel="noopener noreferrer">
                Terms of Service
              </a>
            </p>
          </div>
        </div>

        <div className="consent-actions">
          <button onClick={onDecline} className="btn btn-secondary">
            Cancel Upload
          </button>
          <button onClick={onAccept} className="btn btn-primary">
            I Understand, Proceed
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConsentModal;
