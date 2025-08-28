import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Wallet, 
  Send, 
  Download, 
  Copy, 
  QrCode, 
  History, 
  Settings,
  LogOut,
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Clock
} from 'lucide-react';

const UserDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showQR, setShowQR] = useState(false);

  // Mock user data - replace with API calls
  const userData = {
    username: 'cryptouser123',
    email: 'user@example.com',
    balance: 15420.50,
    walletAddress: 'TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE',
    kycStatus: 'verified'
  };

  const recentTransactions = [
    {
      id: 'TXN001',
      type: 'deposit',
      amount: 5000,
      status: 'completed',
      date: '2024-01-17T10:30:00Z',
      hash: '0xabc123def456...'
    },
    {
      id: 'TXN002',
      type: 'withdraw',
      amount: -1200,
      status: 'pending',
      date: '2024-01-16T14:20:00Z',
      hash: '0xdef456abc123...'
    },
    {
      id: 'TXN003',
      type: 'deposit',
      amount: 850,
      status: 'completed',
      date: '2024-01-15T09:15:00Z',
      hash: '0x123abc456def...'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 text-green-400';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400';
      case 'failed': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleLogout = () => {
    // Replace with your logout logic
    console.log('Logging out...');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className={`absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.02\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"2\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]`}></div>
      
      {/* Header */}
      <header className="relative z-10 bg-gray-900/80 backdrop-blur-xl border-b border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link 
                to="/landingpage"
                className="flex items-center text-gray-400 hover:text-white transition-colors duration-200"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
              <div className="flex items-center gap-3">
                <Wallet className="w-6 h-6 text-cyan-400" />
                <h1 className="text-xl font-bold text-white">My Wallet</h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-300">Welcome, {userData.username}</span>
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors duration-200"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Balance Card */}
        <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-3xl p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-gray-400 text-sm mb-2">Total Balance</p>
              <h2 className="text-4xl font-bold text-white">{userData.balance.toLocaleString()} USDT</h2>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-green-500/20 text-green-400 rounded-xl hover:bg-green-500/30 transition-colors duration-200">
                <Download className="w-4 h-4" />
                Deposit
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500/30 transition-colors duration-200">
                <Send className="w-4 h-4" />
                Withdraw
              </button>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <p className="text-gray-400 text-sm">Wallet Address:</p>
              <code className="text-gray-300 bg-gray-800/50 px-3 py-1 rounded-lg text-sm">
                {userData.walletAddress.substring(0, 12)}...{userData.walletAddress.substring(userData.walletAddress.length - 6)}
              </code>
              <button
                onClick={() => copyToClipboard(userData.walletAddress)}
                className="p-1 text-gray-400 hover:text-gray-300 transition-colors duration-200"
              >
                <Copy className="w-4 h-4" />
              </button>
              <button
                onClick={() => setShowQR(!showQR)}
                className="p-1 text-gray-400 hover:text-gray-300 transition-colors duration-200"
              >
                <QrCode className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-green-400 text-sm">KYC Verified</span>
            </div>
          </div>
        </div>

        {/* QR Code Modal */}
        {showQR && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowQR(false)}>
            <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 max-w-sm w-full mx-4" onClick={e => e.stopPropagation()}>
              <h3 className="text-xl font-bold text-white mb-4 text-center">Wallet QR Code</h3>
              <div className="bg-white p-4 rounded-xl mb-4">
                <div className="w-48 h-48 mx-auto bg-gray-200 rounded-lg flex items-center justify-center">
                  <QrCode className="w-24 h-24 text-gray-400" />
                </div>
              </div>
              <p className="text-gray-400 text-sm text-center mb-4">Scan to get wallet address</p>
              <button
                onClick={() => setShowQR(false)}
                className="w-full py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl mb-8">
          <div className="flex border-b border-gray-700/50">
            {[
              { id: 'overview', label: 'Overview', icon: TrendingUp },
              { id: 'transactions', label: 'Transactions', icon: History },
              { id: 'settings', label: 'Settings', icon: Settings }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'text-cyan-400 border-b-2 border-cyan-400'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gray-800/30 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <TrendingUp className="w-5 h-5 text-green-400" />
                      <p className="text-gray-400 text-sm">Total Deposits</p>
                    </div>
                    <p className="text-xl font-bold text-white">25,430 USDT</p>
                  </div>
                  <div className="bg-gray-800/30 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <TrendingDown className="w-5 h-5 text-red-400" />
                      <p className="text-gray-400 text-sm">Total Withdrawals</p>
                    </div>
                    <p className="text-xl font-bold text-white">10,009 USDT</p>
                  </div>
                  <div className="bg-gray-800/30 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <History className="w-5 h-5 text-blue-400" />
                      <p className="text-gray-400 text-sm">Total Transactions</p>
                    </div>
                    <p className="text-xl font-bold text-white">47</p>
                  </div>
                </div>

                {/* Recent Activity */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    {recentTransactions.slice(0, 3).map((tx) => (
                      <div key={tx.id} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            tx.type === 'deposit' ? 'bg-green-500/20' : 'bg-red-500/20'
                          }`}>
                            {tx.type === 'deposit' ? 
                              <Download className="w-4 h-4 text-green-400" /> : 
                              <Send className="w-4 h-4 text-red-400" />
                            }
                          </div>
                          <div>
                            <p className="text-white font-medium capitalize">{tx.type}</p>
                            <p className="text-gray-400 text-sm">{new Date(tx.date).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-semibold ${tx.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString()} USDT
                          </p>
                          <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(tx.status)}`}>
                            {tx.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'transactions' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">Transaction History</h3>
                  <button className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-colors duration-200">
                    Export
                  </button>
                </div>
                
                <div className="space-y-3">
                  {recentTransactions.map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-4 bg-gray-800/30 rounded-xl">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          tx.type === 'deposit' ? 'bg-green-500/20' : 'bg-red-500/20'
                        }`}>
                          {tx.type === 'deposit' ? 
                            <Download className="w-5 h-5 text-green-400" /> : 
                            <Send className="w-5 h-5 text-red-400" />
                          }
                        </div>
                        <div>
                          <p className="text-white font-medium">{tx.id}</p>
                          <p className="text-gray-400 text-sm">{tx.hash.substring(0, 20)}...</p>
                          <p className="text-gray-400 text-sm">{new Date(tx.date).toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-semibold ${tx.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString()} USDT
                        </p>
                        <span className={`text-xs px-3 py-1 rounded-full ${getStatusColor(tx.status)}`}>
                          {tx.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">Account Settings</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-xl">
                      <div>
                        <p className="text-white font-medium">Email</p>
                        <p className="text-gray-400 text-sm">{userData.email}</p>
                      </div>
                      <button className="px-4 py-2 bg-gray-700/50 text-gray-300 rounded-lg hover:bg-gray-600/50 transition-colors duration-200">
                        Change
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-xl">
                      <div>
                        <p className="text-white font-medium">Password</p>
                        <p className="text-gray-400 text-sm">Last changed 30 days ago</p>
                      </div>
                      <button className="px-4 py-2 bg-gray-700/50 text-gray-300 rounded-lg hover:bg-gray-600/50 transition-colors duration-200">
                        Change
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-xl">
                      <div>
                        <p className="text-white font-medium">Two-Factor Authentication</p>
                        <p className="text-gray-400 text-sm">Add an extra layer of security</p>
                      </div>
                      <button className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-colors duration-200">
                        Enable
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;