'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { AccountType } from '@/types';
import {
  User as UserIcon,
  Building2,
  ShieldCheck,
  Check,
  ArrowRight,
  FileText,
} from 'lucide-react';

export default function AuthPage() {
  const router = useRouter();
  const { user, isAuthenticated, login, register, logout } = useAuth();

  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [accountType, setAccountType] = useState<AccountType>('personal');

  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [gstin, setGstin] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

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
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center mx-auto text-2xl">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-zinc-950 ">
            Welcome, {user.name}
          </h1>
          <p className="text-xs text-zinc-500 mt-1">
            Logged in as <strong>{user.email}</strong> ({user.account_type.toUpperCase()} ACCOUNT)
          </p>
          {user.gstin && (
            <p className="text-xs text-emerald-600 font-mono mt-1 font-semibold">
              GSTIN: {user.gstin} â€¢ Tier 1 Wholesale Active
            </p>
          )}
        </div>

        <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => router.push('/cart')}
            className="bg-[#1248a8] hover:bg-[#0d3b8e] text-white font-bold py-2.5 px-6 rounded-xl text-xs"
          >
            Go to Cart & Checkout
          </button>
          <button
            onClick={logout}
            className="border border-zinc-200  text-zinc-700  font-bold py-2.5 px-6 rounded-xl text-xs"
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
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-950 ">
          {mode === 'signin' ? 'Sign In to Shreeji Infotech' : 'Create an Account'}
        </h1>
        <p className="text-xs text-zinc-500">
          Access order tracking, downloadable GST tax invoices, and wholesale tier pricing.
        </p>
      </div>

      {/* Account Type Toggle (Personal vs Business) */}
      <div className="p-1 rounded-2xl bg-zinc-100  flex items-center gap-1 border border-zinc-200 ">
        <button
          type="button"
          onClick={() => setAccountType('personal')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 ${
            accountType === 'personal'
              ? 'bg-white  text-zinc-950  shadow-xs'
              : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
          }`}
        >
          <UserIcon className="w-4 h-4" />
          <span>Personal Account</span>
        </button>

        <button
          type="button"
          onClick={() => setAccountType('business')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 ${
            accountType === 'business'
              ? 'bg-[#1248a8] text-white shadow-xs'
              : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Business / GST Account</span>
        </button>
      </div>

      {accountType === 'business' && (
        <div className="p-4 rounded-2xl bg-[#ebf2fc]/70 dark:bg-orange-950/40 border border-[#c6daf7] dark:border-orange-800 text-xs text-orange-950 dark:text-orange-200 space-y-1.5">
          <div className="font-bold flex items-center gap-1.5 text-orange-700 dark:text-orange-300">
            <ShieldCheck className="w-4 h-4" /> B2B Registered Business Benefits
          </div>
          <p className="leading-relaxed">
            Enter your 15-digit GSTIN to receive automatic B2B tax invoices with CGST + SGST breakdown for 18% Input Tax Credit (ITC) and unlock wholesale bulk discount rates.
          </p>
        </div>
      )}

      {/* Form Card */}
      <div className="bg-white  p-6 sm:p-8 rounded-3xl border border-zinc-200  shadow-xs space-y-6">
        {/* Sign in / Register Switcher */}
        <div className="flex border-b border-zinc-100  pb-4 text-xs font-bold">
          <button
            type="button"
            onClick={() => setMode('signin')}
            className={`pb-2 mr-6 transition-colors border-b-2 ${
              mode === 'signin'
                ? 'border-[#1248a8] text-[#1248a8]'
                : 'border-transparent text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            Existing Client Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`pb-2 transition-colors border-b-2 ${
              mode === 'register'
                ? 'border-[#1248a8] text-[#1248a8]'
                : 'border-transparent text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            Register New Account
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-300 text-xs rounded-xl font-medium border border-red-200">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {mode === 'register' && (
            <div>
              <label className="block font-semibold text-zinc-700  mb-1">
                {accountType === 'business' ? 'Contact Person Full Name *' : 'Full Name *'}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aryan Patel"
                className="w-full bg-zinc-50  border border-zinc-200  rounded-xl p-3 text-xs focus:ring-1 focus:ring-[#1248a8]"
              />
            </div>
          )}

          {mode === 'register' && accountType === 'business' && (
            <>
              <div>
                <label className="block font-semibold text-zinc-700  mb-1">
                  Company / Firm Registered Legal Name *
                </label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Tech Solutions Pvt Ltd"
                  className="w-full bg-zinc-50  border border-zinc-200  rounded-xl p-3 text-xs focus:ring-1 focus:ring-[#1248a8]"
                />
              </div>

              <div>
                <label className="block font-semibold text-zinc-700  mb-1">
                  Company GSTIN (15 Digits)
                </label>
                <input
                  type="text"
                  maxLength={15}
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value.toUpperCase())}
                  placeholder="24AAACT1234F1Z1"
                  className="w-full font-mono uppercase bg-zinc-50  border border-zinc-200  rounded-xl p-3 text-xs focus:ring-1 focus:ring-[#1248a8]"
                />
              </div>
            </>
          )}

          <div>
            <label className="block font-semibold text-zinc-700  mb-1">
              Work / Business Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full bg-zinc-50  border border-zinc-200  rounded-xl p-3 text-xs focus:ring-1 focus:ring-[#1248a8]"
            />
          </div>

          {mode === 'register' && (
            <div>
              <label className="block font-semibold text-zinc-700  mb-1">
                Phone Number (for Porter delivery OTP) *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="9825012345"
                className="w-full bg-zinc-50  border border-zinc-200  rounded-xl p-3 text-xs focus:ring-1 focus:ring-[#1248a8]"
              />
            </div>
          )}

          <div>
            <label className="block font-semibold text-zinc-700  mb-1">
              Password *
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
              className="w-full bg-zinc-50  border border-zinc-200  rounded-xl p-3 text-xs focus:ring-1 focus:ring-[#1248a8]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#1248a8] hover:bg-[#0d3b8e] text-white font-bold py-3 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-md shadow-orange-600/20"
          >
            <span>{mode === 'signin' ? 'Sign In & Continue' : 'Create B2B Account'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
