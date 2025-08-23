import React, { useState, useMemo } from 'react';
import { Search, Filter, Edit2, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import './TransactionTable.css';

const TransactionTable = ({ transactions, onTransactionUpdate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const itemsPerPage = 10;

  const categories = ['All', 'Food', 'Transport', 'Shopping', 'Entertainment', 'Bills', 'Other'];

  const filteredTransactions = useMemo(() => {
    return transactions.filter(transaction => {
      const matchesSearch = transaction.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           transaction.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === '' || categoryFilter === 'All' || 
                             transaction.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [transactions, searchTerm, categoryFilter]);

  const paginatedTransactions = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredTransactions.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredTransactions, currentPage]);

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);

  const handleEdit = (transaction) => {
    setEditingId(transaction.id);
    setEditData(transaction);
  };

  const handleSave = () => {
    const updatedTransactions = transactions.map(t => 
      t.id === editingId ? editData : t
    );
    onTransactionUpdate(updatedTransactions);
    localStorage.setItem('spendora_transactions', JSON.stringify(updatedTransactions));
    setEditingId(null);
    setEditData({});
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      const updatedTransactions = transactions.filter(t => t.id !== id);
      onTransactionUpdate(updatedTransactions);
      localStorage.setItem('spendora_transactions', JSON.stringify(updatedTransactions));
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      Food: '#FF6B6B',
      Transport: '#4ECDC4',
      Shopping: '#45B7D1',
      Entertainment: '#96CEB4',
      Bills: '#FFEAA7',
      Other: '#DDA0DD'
    };
    return colors[category] || '#B0BEC5';
  };

  return (
    <div className="transaction-table">
      <div className="table-header">
        <h2>Recent Transactions</h2>
        <div className="table-controls">
          <div className="search-box">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-box">
            <Filter size={16} />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category === 'All' ? '' : category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="table-empty">
          <p>No transactions found</p>
          <span>Try adjusting your search or filter criteria</span>
        </div>
      ) : (
        <>
          <div className="table-container">
            <table className="transactions">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Merchant</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedTransactions.map(transaction => (
                  <tr key={transaction.id}>
                    <td>
                      {editingId === transaction.id ? (
                        <input
                          type="date"
                          value={editData.date}
                          onChange={(e) => setEditData({...editData, date: e.target.value})}
                        />
                      ) : (
                        new Date(transaction.date).toLocaleDateString()
                      )}
                    </td>
                    <td>
                      {editingId === transaction.id ? (
                        <input
                          type="text"
                          value={editData.merchant}
                          onChange={(e) => setEditData({...editData, merchant: e.target.value})}
                        />
                      ) : (
                        <div className="merchant-cell">
                          <span className="merchant-name">{transaction.merchant}</span>
                          <span className="merchant-desc">{transaction.description}</span>
                        </div>
                      )}
                    </td>
                    <td>
                      {editingId === transaction.id ? (
                        <select
                          value={editData.category}
                          onChange={(e) => setEditData({...editData, category: e.target.value})}
                        >
                          {categories.slice(1).map(category => (
                            <option key={category} value={category}>
                              {category}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span 
                          className="category-badge"
                          style={{ backgroundColor: getCategoryColor(transaction.category) }}
                        >
                          {transaction.category}
                        </span>
                      )}
                    </td>
                    <td>
                      {editingId === transaction.id ? (
                        <input
                          type="number"
                          value={editData.amount}
                          onChange={(e) => setEditData({...editData, amount: parseFloat(e.target.value)})}
                        />
                      ) : (
                        <span className={`amount ${transaction.type}`}>
                          {transaction.type === 'debit' ? '-' : '+'}₹{transaction.amount.toLocaleString()}
                        </span>
                      )}
                    </td>
                    <td>
                      {editingId === transaction.id ? (
                        <div className="edit-actions">
                          <button onClick={handleSave} className="btn-save">
                            Save
                          </button>
                          <button onClick={handleCancel} className="btn-cancel">
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="row-actions">
                          <button
                            onClick={() => handleEdit(transaction)}
                            className="action-btn edit"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => handleDelete(transaction.id)}
                            className="action-btn delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="table-pagination">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="pagination-btn"
              >
                <ChevronLeft size={16} />
                Previous
              </button>
              
              <div className="pagination-info">
                <span>
                  Page {currentPage} of {totalPages} 
                  ({filteredTransactions.length} transactions)
                </span>
              </div>

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="pagination-btn"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TransactionTable;
