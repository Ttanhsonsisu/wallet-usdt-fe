import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LandingPage from './components/Landing/LandingPage';
import UserAuth from './components/Users/UserAuth';
import UserDashboard from './components/Users/UserDashboard';
import Documentation from './components/Docs/Documentation';
import SwaggerUI from './components/Swagger/SwaggerUI';
import LoginForm from './components/Auth/LoginForm';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import UserManagement from './components/Users/UserManagement';
import TransactionManagement from './components/Transactions/TransactionManagement';
import WalletManagement from './components/Wallets/WalletManagement';
import ApprovalSystem from './components/Approvals/ApprovalSystem';

const MainApp: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'users':
        return <UserManagement />;
      case 'transactions':
        return <TransactionManagement />;
      case 'wallets':
        return <WalletManagement />;
      case 'approvals':
        return <ApprovalSystem />;
      case 'analytics':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-white mb-4">Analytics</h2>
            <p className="text-gray-400">Analytics section coming soon...</p>
          </div>
        );
      case 'settings':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-white mb-4">Settings</h2>
            <p className="text-gray-400">Settings section coming soon...</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  if (!user) {
    return <LoginForm />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex">
      <div className={`absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.02\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"2\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]`}></div>
      
      <Sidebar 
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onLogout={logout}
      />
      
      <div className="flex-1 relative">
        <main className="p-6 h-full overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  )
 
};

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Landing Page */}
          <Route path="/landingpage" element={<LandingPage />} />
          
          {/* User Routes */}
          <Route path="/user/login" element={<UserAuth mode="login" />} />
          <Route path="/user/register" element={<UserAuth mode="register" />} />
          <Route path="/user/dashboard" element={<UserDashboard />} />
          
          {/* Documentation Routes */}
          <Route path="/docs" element={<Documentation />} />
          <Route path="/api-docs" element={<SwaggerUI />} />
          
          {/* Admin Routes */}
          <Route path="/admin/*" element={<MainApp />} />
          
          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/landingpage" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;