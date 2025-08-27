export interface User {
  id: string;
  email: string;
  username: string;
  status: 'active' | 'suspended' | 'pending';
  balance: number;
  createdAt: string;
  lastLogin?: string;
  kycStatus: 'verified' | 'pending' | 'rejected';
}

export interface Transaction {
  id: string;
  userId: string;
  username: string;
  type: 'deposit' | 'withdraw' | 'transfer';
  amount: number;
  status: 'pending' | 'completed' | 'rejected' | 'processing';
  createdAt: string;
  hash?: string;
  address?: string;
  fee: number;
}

export interface Wallet {
  id: string;
  userId: string;
  username: string;
  address: string;
  balance: number;
  type: 'hot' | 'cold';
  status: 'active' | 'frozen';
}

export interface AuthUser {
  id: string;
  email: string;
  username: string;
  role: 'admin' | 'user';
}