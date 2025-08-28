import React from 'react';
import { Users, CreditCard, Wallet, TrendingUp } from 'lucide-react';
import StatsCard from './StatsCard';

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Total Users',
      value: '2,847',
      change: '+12%',
      changeType: 'positive' as const,
      icon: Users,
      gradient: 'bg-gradient-to-r from-blue-500 to-purple-500'
    },
    {
      title: 'Total Transactions',
      value: '18,923',
      change: '+8%',
      changeType: 'positive' as const,
      icon: CreditCard,
      gradient: 'bg-gradient-to-r from-green-500 to-teal-500'
    },
    {
      title: 'Total Volume (USDT)',
      value: '1,245,678',
      change: '+15%',
      changeType: 'positive' as const,
      icon: TrendingUp,
      gradient: 'bg-gradient-to-r from-yellow-500 to-orange-500'
    },
    {
      title: 'Active Wallets',
      value: '1,856',
      change: '+5%',
      changeType: 'positive' as const,
      icon: Wallet,
      gradient: 'bg-gradient-to-r from-pink-500 to-rose-500'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Overview of your USDT payment gateway</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Recent Transactions</h3>
          <div className="space-y-4">
            {[
              { id: 'TXN001', user: 'user@example.com', amount: '+1,500 USDT', status: 'completed' },
              { id: 'TXN002', user: 'trader@example.com', amount: '-850 USDT', status: 'pending' },
              { id: 'TXN003', user: 'investor@example.com', amount: '+2,100 USDT', status: 'completed' },
              { id: 'TXN001', user: 'user@example.com', amount: '+1,500 USDT', status: 'completed' },
              { id: 'TXN002', user: 'trader@example.com', amount: '-850 USDT', status: 'pending' },
              { id: 'TXN003', user: 'investor@example.com', amount: '+2,100 USDT', status: 'completed' }
            ].map((tx, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-xl">
                <div>
                  <p className="text-white font-medium">{tx.id}</p>
                  <p className="text-gray-400 text-sm">{tx.user}</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-semibold">{tx.amount}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    tx.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {tx.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6">
          <h3 className="text-xl font-semibold text-white mb-4">System Status</h3>
          <div className="space-y-4">
            {[
              { service: 'Payment Processing', status: 'operational', uptime: '99.9%' },
              { service: 'API Gateway', status: 'operational', uptime: '99.8%' },
              { service: 'Database', status: 'operational', uptime: '99.9%' },
              { service: 'Wallet Service', status: 'maintenance', uptime: '98.5%' }
            ].map((service, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-xl">
                <div>
                  <p className="text-white font-medium">{service.service}</p>
                  <p className="text-gray-400 text-sm">Uptime: {service.uptime}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  service.status === 'operational' 
                    ? 'bg-green-500/20 text-green-400' 
                    : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {service.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;