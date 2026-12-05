'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { AccountType, User } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, accountType?: AccountType) => void;
  register: (data: {
    name: string;
    email: string;
    phone: string;
    account_type: AccountType;
    business_name?: string;
    gstin?: string;
  }) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('shreeji_auth_user');
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const login = (email: string, accountType: AccountType = 'personal') => {
    const isBiz = accountType === 'business' || email.includes('tech') || email.includes('corp');
    const newUser: User = {
      id: 1,
      name: isBiz ? 'TechCorp Solutions' : 'Aryan Patel',
      email,
      phone: '+91 93777 04344',
      account_type: isBiz ? 'business' : 'personal',
      business_name: isBiz ? 'TechCorp Solutions Pvt Ltd' : undefined,
      gstin: isBiz ? '24AAACT1234F1Z1' : undefined,
      price_tier: isBiz ? 'tier1' : 'retail',
    };
    setUser(newUser);
    localStorage.setItem('shreeji_auth_user', JSON.stringify(newUser));
  };

  const register = (data: {
    name: string;
    email: string;
    phone: string;
    account_type: AccountType;
    business_name?: string;
    gstin?: string;
  }) => {
    const newUser: User = {
      id: Date.now(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      account_type: data.account_type,
      business_name: data.business_name,
      gstin: data.gstin,
      price_tier: data.account_type === 'business' ? 'tier1' : 'retail',
    };
    setUser(newUser);
    localStorage.setItem('shreeji_auth_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('shreeji_auth_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
