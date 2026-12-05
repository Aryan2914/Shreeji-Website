'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { AccountType } from '@/types';
import {
  User as UserIcon,
  Building2,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';

export default function AuthPage() {
  const router = useRouter();
  const { user, isAuthenticated, login, register, logout } = useAuth();

  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [accountType, setAccountType] = useState<AccountType>('personal');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [gstin, setGstin] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const inputClass =
    'w-full bg-[#080c15] border border-white/15 rounded-xl p-3 text-xs text-white placeholder-[#6c7a93] focus:outline-none focus:border-[#60a5fa] transition-colors';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (mode === 'signin') {
      if (!email || !password) {
        setErrorMsg('Please enter both email and password.');
        return;
      }
      login(email, accountType);
      router.push('/cart');
    } else {
      if (!name || !email || !phone) {
        setErrorMsg('Please fill in all mandatory fields.');
        return;
      }
      if (accountType === 'business') {
        if (!businessName) {
          setErrorMsg('Company legal name is required for business accounts.');
          return;
        }
        if (gstin && gstin.length !== 15) {
          setErrorMsg('Indian GSTIN must be exactly 15 alphanumeric characters.');
          return;
        }
      }
      register({
        name,
        email,
        phone,
        account_type: accountType,
        business_name: businessName,
        gstin,
      });
      router.push('/cart');
    }
  };

  if (isAuthenticated && user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-[#2dd4bf]/15 border border-[#2dd4bf]/30 text-[#2dd4bf] flex items-center justify-center mx-auto">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-extrabold text-white">
            Welcome, {user.name}
          </h1>
          <p className="text-xs text-[#9aa7bd] mt-1">
            Logged in as <strong className="text-white">{user.email}</strong> ({user.account_type.toUpperCase()} ACCOUNT)
          </p>
          {user.gstin && (
            <p className="text-xs text-[#2dd4bf] font-mono mt-1.5 font-semibold">
              GSTIN: {user.gstin} · Tier 1 Wholesale Active
            </p>
          )}
        </div>

        <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => router.push('/cart')}
            className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold py-2.5 px-6 rounded-xl text-xs cursor-pointer transition-colors"
          >
            Go to Cart &amp; Checkout
          </button>
          <button
            type="button"
            onClick={logout}
            className="border border-white/15 hover:bg-white/10 text-white font-bold py-2.5 px-6 rounded-xl text-xs cursor-pointer transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-[-0.025em]">
          {mode === 'signin' ? 'Sign In to Shreeji Infotech' : 'Create an Account'}
        </h1>
        <p className="text-xs text-[#9aa7bd]">
          Access order tracking, downloadable GST tax invoices, and wholesale tier pricing.
        </p>
      </div>

      {/* Account Type Toggle */}
      <div className="p-1 rounded-2xl bg-[#0c111d] flex items-center gap-1 border border-white/10">
        <button
          type="button"
          onClick={() => setAccountType('personal')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer ${
            accountType === 'personal'
              ? 'bg-[#2563eb] text-white'
              : 'text-[#9aa7bd] hover:text-white'
          }`}
        >
          <UserIcon className="w-4 h-4" />
          <span>Personal Account</span>
        </button>

        <button
          type="button"
          onClick={() => setAccountType('business')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer ${
            accountType === 'business'
              ? 'bg-[#2563eb] text-white'
              : 'text-[#9aa7bd] hover:text-white'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Business / GST Account</span>
        </button>
      </div>

      {accountType === 'business' && (
        <div className="p-4 rounded-2xl bg-[#2563eb]/12 border border-[#60a5fa]/30 text-xs text-[#cbd5e1] space-y-1.5">
          <div className="font-bold flex items-center gap-1.5 text-[#60a5fa]">
            <ShieldCheck className="w-4 h-4" /> B2B Registered Business Benefits
          </div>
          <p className="leading-relaxed">
            Enter your 15-digit GSTIN to receive automatic B2B tax invoices with CGST + SGST breakdown for 18% Input Tax Credit (ITC) and unlock wholesale bulk discount rates.
          </p>
        </div>
      )}

      {/* Form Card */}
      <div className="bg-[#0c111d] p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6">
        <div className="flex border-b border-white/10 pb-3 text-xs font-bold">
          <button
            type="button"
            onClick={() => setMode('signin')}
            className={`pb-2 mr-6 transition-colors border-b-2 cursor-pointer ${
              mode === 'signin'
                ? 'border-[#60a5fa] text-white'
                : 'border-transparent text-[#9aa7bd] hover:text-white'
            }`}
          >
            Existing Client Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`pb-2 transition-colors border-b-2 cursor-pointer ${
              mode === 'register'
                ? 'border-[#60a5fa] text-white'
                : 'border-transparent text-[#9aa7bd] hover:text-white'
            }`}
          >
            Register New Account
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-500/10 text-red-300 text-xs rounded-xl font-medium border border-red-500/30">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {mode === 'register' && (
            <div>
              <label className="block font-semibold text-[#cbd5e1] mb-1.5">
                {accountType === 'business' ? 'Contact Person Full Name *' : 'Full Name *'}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aryan Patel"
                className={inputClass}
              />
            </div>
          )}

          {mode === 'register' && accountType === 'business' && (
            <>
              <div>
                <label className="block font-semibold text-[#cbd5e1] mb-1.5">
                  Company / Firm Registered Legal Name *
                </label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Tech Solutions Pvt Ltd"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block font-semibold text-[#cbd5e1] mb-1.5">
                  Company GSTIN (15 Digits)
                </label>
                <input
                  type="text"
                  maxLength={15}
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value.toUpperCase())}
                  placeholder="24AAACT1234F1Z1"
                  className={`${inputClass} font-mono uppercase`}
                />
              </div>
            </>
          )}

          <div>
            <label className="block font-semibold text-[#cbd5e1] mb-1.5">
              Work / Business Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className={inputClass}
            />
          </div>

          {mode === 'register' && (
            <div>
              <label className="block font-semibold text-[#cbd5e1] mb-1.5">
                Phone Number (for Porter delivery OTP) *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +91 93777 04344"
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label className="block font-semibold text-[#cbd5e1] mb-1.5">
              Password *
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold py-3 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#2563eb]/25 cursor-pointer"
          >
            <span>{mode === 'signin' ? 'Sign In & Continue' : 'Create B2B Account'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
