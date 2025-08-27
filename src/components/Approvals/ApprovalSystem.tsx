import React, { useState } from 'react';
import { Clock, Check, X, AlertTriangle } from 'lucide-react';

interface PendingApproval {
  id: string;
  type: 'kyc' | 'withdrawal' | 'large_deposit';
  username: string;
  amount?: number;
  details: string;
  createdAt: string;
  priority: 'low' | 'medium' | 'high';
}

const ApprovalSystem: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  // Mock data - replace with API call
  const pendingApprovals: PendingApproval[] = [
    {
      id: 'APR001',
      type: 'kyc',
      username: 'newuser123',
      details: 'KYC verification documents submitted',
      createdAt: '2024-01-17T10:30:00Z',
      priority: 'medium'
    },
    {
      id: 'APR002',
      type: 'withdrawal',
      username: 'cryptotrader1',
      amount: 50000,
      details: 'Large withdrawal request',
      createdAt: '2024-01-17T11:15:00Z',
      priority: 'high'
    },
    {
      id: 'APR003',
      type: 'large_deposit',
      username: 'whaletrader',
      amount: 100000,
      details: 'Large deposit verification required',
      createdAt: '2024-01-17T09:45:00Z',
      priority: 'high'
    }
  ];

  const filteredApprovals = pendingApprovals.filter(approval => 
    filter === 'all' || approval.type === filter
  );

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/20 text-red-400';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400';
      case 'low': return 'bg-green-500/20 text-green-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'kyc': return '📋';
      case 'withdrawal': return '💸';
      case 'large_deposit': return '💰';
      default: return '📄';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'kyc': return 'KYC Verification';
      case 'withdrawal': return 'Withdrawal';
      case 'large_deposit': return 'Large Deposit';
      default: return 'Unknown';
    }
  };

  const handleApprove = (approvalId: string) => {
    // Replace with API call
    console.log('Approving:', approvalId);
  };

  const handleReject = (approvalId: string) => {
    // Replace with API call
    console.log('Rejecting:', approvalId);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Approval System</h1>
        <p className="text-gray-400">Review and approve pending requests</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Pending Approvals', value: '12', icon: Clock, color: 'from-yellow-500 to-orange-500' },
          { label: 'High Priority', value: '3', icon: AlertTriangle, color: 'from-red-500 to-pink-500' },
          { label: 'KYC Reviews', value: '5', icon: Check, color: 'from-blue-500 to-purple-500' },
          { label: 'Approved Today', value: '18', icon: Check, color: 'from-green-500 to-teal-500' }
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
              <p className="text-xl font-bold text-white">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6">
        <div className="flex gap-3">
          {[
            { value: 'all', label: 'All Types' },
            { value: 'kyc', label: 'KYC' },
            { value: 'withdrawal', label: 'Withdrawals' },
            { value: 'large_deposit', label: 'Large Deposits' }
          ].map((filterOption) => (
            <button
              key={filterOption.value}
              onClick={() => setFilter(filterOption.value)}
              className={`px-4 py-2 rounded-xl transition-all duration-200 ${
                filter === filterOption.value
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
              }`}
            >
              {filterOption.label}
            </button>
          ))}
        </div>
      </div>

      {/* Approvals List */}
      <div className="space-y-4">
        {filteredApprovals.map((approval) => (
          <div key={approval.id} className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{getTypeIcon(approval.type)}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{getTypeLabel(approval.type)}</h3>
                    <p className="text-sm text-gray-400">ID: {approval.id}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium uppercase ${getPriorityColor(approval.priority)}`}>
                    {approval.priority} Priority
                  </span>
                </div>
                
                <div className="space-y-2 mb-4">
                  <p className="text-white"><span className="text-gray-400">User:</span> {approval.username}</p>
                  {approval.amount && (
                    <p className="text-white"><span className="text-gray-400">Amount:</span> {approval.amount.toLocaleString()} USDT</p>
                  )}
                  <p className="text-white"><span className="text-gray-400">Details:</span> {approval.details}</p>
                  <p className="text-gray-400 text-sm">
                    Submitted: {new Date(approval.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex gap-3 ml-6">
                <button
                  onClick={() => handleReject(approval.id)}
                  className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl hover:bg-red-500/20 transition-all duration-200"
                >
                  <X className="w-4 h-4" />
                  Reject
                </button>
                <button
                  onClick={() => handleApprove(approval.id)}
                  className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl hover:bg-green-500/20 transition-all duration-200"
                >
                  <Check className="w-4 h-4" />
                  Approve
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredApprovals.length === 0 && (
        <div className="text-center py-12">
          <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No Pending Approvals</h3>
          <p className="text-gray-400">All requests have been processed.</p>
        </div>
      )}
    </div>
  );
};

export default ApprovalSystem;