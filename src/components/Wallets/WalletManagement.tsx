import React, { useState } from 'react';
import { Search, Wallet, Shield, AlertCircle, Copy } from 'lucide-react';
import { Wallet as WalletType } from '../../types';

const WalletManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data - replace with API call
  const wallets: WalletType[] = [
    {
      id: '1',
      userId: '1',
      username: 'cryptotrader1',
      address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
      balance: 5000.50,
      type: 'hot',
      status: 'active'
    },
    {
      id: '2',
      userId: '2',
      username: 'hodler2024',
      address: '3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy',
      balance: 1200.00,
      type: 'cold',
      status: 'active'
    },
    {
      id: '3',
      userId: '3',
      username: 'daytrader',
      address: 'bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq',
      balance: 850.75,
      type: 'hot',
      status: 'frozen'
    }
  ];

  const filteredWallets = wallets.filter(wallet =>
    wallet.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    wallet.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'hot': return 'bg-orange-500/20 text-orange-400';
      case 'cold': return 'bg-blue-500/20 text-blue-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-400';
      case 'frozen': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Wallet Management</h1>
        <p className="text-gray-400">Monitor and manage user wallets</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Wallets', value: '2,847', icon: Wallet, color: 'from-blue-500 to-purple-500' },
          { label: 'Active Wallets', value: '2,654', icon: Shield, color: 'from-green-500 to-teal-500' },
          { label: 'Frozen Wallets', value: '193', icon: AlertCircle, color: 'from-red-500 to-pink-500' },
          { label: 'Total Balance', value: '1,245,678 USDT', icon: Wallet, color: 'from-yellow-500 to-orange-500' }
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

      {/* Search */}
      <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by username or wallet address..."
            className="w-full pl-12 pr-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
          />
        </div>
      </div>

      {/* Wallets Table */}
      <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800/50 border-b border-gray-700/50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">User</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Wallet Address</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Balance</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Type</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Status</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700/50">
              {filteredWallets.map((wallet) => (
                <tr key={wallet.id} className="hover:bg-gray-800/30 transition-colors duration-200">
                  <td className="px-6 py-4">
                    <p className="text-white font-medium">{wallet.username}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <code className="text-gray-300 bg-gray-800/50 px-2 py-1 rounded text-sm">
                        {wallet.address.substring(0, 12)}...{wallet.address.substring(wallet.address.length - 6)}
                      </code>
                      <button
                        onClick={() => copyToClipboard(wallet.address)}
                        className="p-1 text-gray-400 hover:text-gray-300 transition-colors duration-200"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-white font-mono">{wallet.balance.toLocaleString()} USDT</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium uppercase ${getTypeColor(wallet.type)}`}>
                      {wallet.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(wallet.status)}`}>
                      {wallet.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {wallet.status === 'active' ? (
                        <button className="px-3 py-1 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors duration-200 text-sm">
                          Freeze
                        </button>
                      ) : (
                        <button className="px-3 py-1 text-green-400 hover:bg-green-500/10 rounded-lg transition-colors duration-200 text-sm">
                          Unfreeze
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
    </div>
  );
};

export default WalletManagement;