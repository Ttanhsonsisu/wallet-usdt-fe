import React, { useState } from 'react';
import { Search, Filter, Eye, Check, X, Clock } from 'lucide-react';
import { Transaction } from '../../types';

const TransactionManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');

  // Mock data - replace with API call
  const transactions: Transaction[] = [
    {
      id: 'TXN001',
      userId: '1',
      username: 'cryptotrader1',
      type: 'deposit',
      amount: 5000,
      status: 'completed',
      createdAt: '2024-01-15T10:30:00Z',
      hash: '0xabc123...',
      fee: 5,
      address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa'
    },
    {
      id: 'TXN002',
      userId: '2',
      username: 'hodler2024',
      type: 'withdraw',
      amount: 1200,
      status: 'pending',
      createdAt: '2024-01-16T14:20:00Z',
      fee: 2,
      address: '3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy'
    },
    {
      id: 'TXN003',
      userId: '3',
      username: 'daytrader',
      type: 'transfer',
      amount: 850,
      status: 'processing',
      createdAt: '2024-01-17T09:15:00Z',
      fee: 1
    }
  ];

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tx.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || tx.status === filterStatus;
    const matchesType = filterType === 'all' || tx.type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 text-green-400';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400';
      case 'processing': return 'bg-blue-500/20 text-blue-400';
      case 'rejected': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'deposit': return 'text-green-400';
      case 'withdraw': return 'text-red-400';
      case 'transfer': return 'text-blue-400';
      default: return 'text-gray-400';
    }
  };

  const handleApprove = (transactionId: string) => {
    // Replace with API call
    console.log('Approving transaction:', transactionId);
  };

  const handleReject = (transactionId: string) => {
    // Replace with API call
    console.log('Rejecting transaction:', transactionId);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Transaction Management</h1>
        <p className="text-gray-400">Monitor and manage all transactions</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by transaction ID or username..."
              className="w-full pl-12 pr-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
            />
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="pl-12 pr-8 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
            >
              <option value="all">All Types</option>
              <option value="deposit">Deposit</option>
              <option value="withdraw">Withdraw</option>
              <option value="transfer">Transfer</option>
            </select>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800/50 border-b border-gray-700/50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Transaction</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">User</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Type</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Amount</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Status</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Date</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700/50">
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-gray-800/30 transition-colors duration-200">
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-white font-medium">{tx.id}</p>
                      {tx.hash && (
                        <p className="text-gray-400 text-sm font-mono">{tx.hash.substring(0, 10)}...</p>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-white">{tx.username}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`font-medium capitalize ${getTypeColor(tx.type)}`}>
                      {tx.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-white font-mono">{tx.amount.toLocaleString()} USDT</p>
                      <p className="text-gray-400 text-sm">Fee: {tx.fee} USDT</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(tx.status)}`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-300">{new Date(tx.createdAt).toLocaleDateString()}</p>
                    <p className="text-gray-400 text-sm">{new Date(tx.createdAt).toLocaleTimeString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors duration-200">
                        <Eye className="w-4 h-4" />
                      </button>
                      {tx.status === 'pending' && (
                        <>
                          <button 
                            onClick={() => handleApprove(tx.id)}
                            className="p-2 text-green-400 hover:bg-green-500/10 rounded-lg transition-colors duration-200"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleReject(tx.id)}
                            className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors duration-200"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      {tx.status === 'processing' && (
                        <button className="p-2 text-yellow-400 hover:bg-yellow-500/10 rounded-lg transition-colors duration-200">
                          <Clock className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Pending Transactions', value: '15', color: 'text-yellow-400' },
          { label: 'Processing', value: '8', color: 'text-blue-400' },
          { label: 'Completed Today', value: '142', color: 'text-green-400' },
          { label: 'Total Volume', value: '125,630 USDT', color: 'text-purple-400' }
        ].map((stat, index) => (
          <div key={index} className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-xl p-4">
            <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
            <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionManagement;