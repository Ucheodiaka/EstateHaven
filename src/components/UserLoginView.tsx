import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import {
  User,
  ShieldCheck,
  Building2,
  Lock,
  Mail,
  UserCheck,
  UserPlus,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  AlertCircle,
  Briefcase,
  Phone
} from 'lucide-react';

export const UserLoginView: React.FC = () => {
  const {
    loginWithCredentials,
    registerUser,
    loginWithGoogle,
    allUsers,
    navigateTo,
    loginUser
  } = useApp();

  const [activeTab, setActiveTab] = useState<'signin' | 'register'>('signin');
  const [showGooglePicker, setShowGooglePicker] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Sign In Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Register Form State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regPhone, setRegPhone] = useState('');
  const [regRole, setRegRole] = useState<UserRole>('buyer');
  const [regAgency, setRegAgency] = useState('');

  // Non-admin mock users for quick 1-click select
  const nonAdminUsers = allUsers.filter(u => u.role !== 'admin');

  const handleFillCredentials = (email: string, pass: string) => {
    setLoginEmail(email);
    setLoginPassword(pass);
    setErrorMessage('');
  };

  const handleManualLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    const cleanEmail = loginEmail.trim().toLowerCase();
    if (!cleanEmail) {
      setErrorMessage('Please enter your email address.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const res = loginWithCredentials(cleanEmail, loginPassword);
      setIsLoading(false);
      if (!res.success) {
        setErrorMessage(res.message);
      }
    }, 400);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    const cleanEmail = regEmail.trim().toLowerCase();

    if (!regName.trim() || !cleanEmail) {
      setErrorMessage('Please provide both your name and email address.');
      return;
    }

    if (!regPassword || regPassword.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setErrorMessage('Passwords do not match. Please re-enter.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      registerUser({
        name: regName.trim(),
        email: cleanEmail,
        password: regPassword,
        phone: regPhone.trim() || '+234 800 123 4567',
        role: regRole,
        agencyName: regAgency.trim() || undefined,
        bio: `${regRole === 'agent' ? 'Licensed Real Estate Agent' : regRole === 'landlord' ? 'Property Developer & Landlord' : 'Luxury Property Investor'} on EstateHaven.`
      });
      setIsLoading(false);
      navigateTo('user_dashboard', 'overview');
    }, 500);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full space-y-7 bg-[#0d0d0d] p-8 sm:p-10 rounded-3xl border border-[#1f1f1f] shadow-2xl relative overflow-hidden text-left">
        
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#d4af37]/5 blur-[90px] rounded-full pointer-events-none" />

        <div className="relative z-10 text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#d4af37] to-[#8c7320] flex items-center justify-center text-black shadow-xl shadow-[#d4af37]/20">
            <User className="w-8 h-8" />
          </div>
          
          <div>
            <span className="px-2.5 py-0.5 bg-[#1a1a1a] text-[#d4af37] text-[10px] font-bold uppercase tracking-wider rounded-lg border border-[#d4af37]/30">
              Resident & Realtor Portal
            </span>
            <h2 className="text-2xl font-serif font-bold text-[#f5f5f5] mt-2">
              EstateHaven Portal Access
            </h2>
            <p className="text-xs text-[#888888] mt-1">
              Sign in to manage saved properties, viewing tours, verified inquiries, and listings.
            </p>
          </div>
        </div>

        {/* Tab switch: Sign In vs Register */}
        <div className="relative z-10 flex bg-[#141414] p-1 rounded-2xl border border-[#222]">
          <button
            type="button"
            onClick={() => {
              setActiveTab('signin');
              setErrorMessage('');
            }}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'signin'
                ? 'bg-[#d4af37] text-black shadow-md'
                : 'text-[#888] hover:text-[#e0e0e0]'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>Sign In to Account</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('register');
              setErrorMessage('');
            }}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'register'
                ? 'bg-[#d4af37] text-black shadow-md'
                : 'text-[#888] hover:text-[#e0e0e0]'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>Create New Profile</span>
          </button>
        </div>

        {/* Error Notification */}
        {errorMessage && (
          <div className="p-3 bg-red-950/40 border border-red-800/60 rounded-xl flex items-start gap-2.5 text-red-300 text-xs animate-fade-in">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <p className="leading-snug">{errorMessage}</p>
          </div>
        )}

        {/* TAB 1: SIGN IN */}
        {activeTab === 'signin' && (
          <div className="relative z-10 space-y-5">
            
            {/* Google 1-Click Login Button */}
            {!showGooglePicker ? (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setShowGooglePicker(true)}
                  className="w-full py-3 px-4 bg-[#161616] hover:bg-[#202020] text-[#f0f0f0] border border-[#2b2b2b] hover:border-[#d4af37]/50 rounded-2xl text-xs font-bold flex items-center justify-center gap-3 transition-all cursor-pointer shadow-sm"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span>Continue with Google</span>
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 ml-auto font-mono">
                    1-Click
                  </span>
                </button>

                <div className="flex items-center gap-3 py-1">
                  <div className="flex-1 h-[1px] bg-[#222]" />
                  <span className="text-[10px] uppercase font-bold text-[#666]">or sign in with password credentials</span>
                  <div className="flex-1 h-[1px] bg-[#222]" />
                </div>
              </div>
            ) : (
              <div className="p-4 bg-[#141414] rounded-2xl border border-[#2a2a2a] space-y-3 animate-fade-in text-left">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                    <span className="text-xs font-bold text-[#f0f0f0]">Select Google Profile</span>
                  </div>
                  <button
                    onClick={() => setShowGooglePicker(false)}
                    className="text-[11px] text-[#888] hover:text-[#eee] cursor-pointer"
                  >
                    Back
                  </button>
                </div>

                <div className="space-y-1.5">
                  <button
                    onClick={() => {
                      setIsLoading(true);
                      setTimeout(() => {
                        loginWithGoogle({
                          email: 'ucheodiaka@gmail.com',
                          name: 'Uche Odiaka',
                          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
                          role: 'admin'
                        });
                        setIsLoading(false);
                      }, 400);
                    }}
                    className="w-full p-2.5 bg-[#181818] hover:bg-[#202020] border border-[#2a2a2a] hover:border-[#d4af37]/50 rounded-xl flex items-center justify-between text-left transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80"
                        alt="Uche"
                        className="w-8 h-8 rounded-full object-cover border border-[#444]"
                      />
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-[#f0f0f0] block truncate">Uche Odiaka</span>
                        <span className="text-[10px] text-[#888] block truncate">ucheodiaka@gmail.com</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-[#d4af37] bg-[#d4af37]/10 px-2 py-0.5 rounded-md border border-[#d4af37]/30 shrink-0">
                      Admin
                    </span>
                  </button>

                  <button
                    onClick={() => {
                      setIsLoading(true);
                      setTimeout(() => {
                        loginWithGoogle({
                          email: 'alex.rivera@example.com',
                          name: 'Alex Rivera',
                          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
                          role: 'buyer'
                        });
                        setIsLoading(false);
                      }, 400);
                    }}
                    className="w-full p-2.5 bg-[#181818] hover:bg-[#202020] border border-[#2a2a2a] hover:border-[#d4af37]/50 rounded-xl flex items-center justify-between text-left transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                        AR
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-[#f0f0f0] block truncate">Alex Rivera</span>
                        <span className="text-[10px] text-[#888] block truncate">alex.rivera@example.com</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-md border border-blue-500/30 shrink-0">
                      Buyer
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Quick Demo Credentials Strip */}
            <div className="p-3 bg-[#141414] rounded-2xl border border-[#222] space-y-2">
              <div className="flex items-center justify-between text-[11px] text-[#888]">
                <span>Quick Auto-Fill Credentials:</span>
                <span className="text-[10px] text-[#666]">Click to load</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleFillCredentials('ucheodiaka@gmail.com', 'admin123')}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-all text-left flex items-center gap-1.5 cursor-pointer ${
                    loginEmail === 'ucheodiaka@gmail.com'
                      ? 'bg-[#d4af37]/20 text-[#d4af37] border-[#d4af37]/50'
                      : 'bg-[#181818] text-[#e0e0e0] border-[#292929] hover:border-[#d4af37]/30'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                  <div className="truncate">
                    <span className="truncate block">Admin (Uche)</span>
                    <span className="text-[9px] text-[#888] font-mono block">pass: admin123</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleFillCredentials('alex.rivera@example.com', 'password123')}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold border transition-all text-left flex items-center gap-1.5 cursor-pointer ${
                    loginEmail === 'alex.rivera@example.com'
                      ? 'bg-[#222] text-[#d4af37] border-[#d4af37]/50'
                      : 'bg-[#181818] text-[#aaa] border-[#292929] hover:text-[#eee]'
                  }`}
                >
                  <User className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <div className="truncate">
                    <span className="truncate block">Resident (Alex)</span>
                    <span className="text-[9px] text-[#888] font-mono block">pass: password123</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Email + Password Sign In Form */}
            <form onSubmit={handleManualLogin} className="space-y-3.5">
              <div className="text-left space-y-1">
                <label className="text-xs font-semibold text-[#888]">Email Address *</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={e => {
                      setLoginEmail(e.target.value);
                      setErrorMessage('');
                    }}
                    placeholder="e.g. resident@example.com"
                    className="w-full px-3.5 py-2.5 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37] transition-colors pl-9"
                  />
                  <Mail className="w-4 h-4 text-[#666] absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="text-left space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <label className="font-semibold text-[#888]">Password *</label>
                  <span className="text-[10px] text-[#666]">Demo default: password123</span>
                </div>
                <div className="relative">
                  <input
                    type={showLoginPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={e => {
                      setLoginPassword(e.target.value);
                      setErrorMessage('');
                    }}
                    placeholder="Enter your account password"
                    className="w-full px-3.5 py-2.5 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37] transition-colors pl-9 pr-9"
                  />
                  <Lock className="w-4 h-4 text-[#666] absolute left-3 top-1/2 -translate-y-1/2" />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="p-1 text-[#666] hover:text-[#bbb] absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-gradient-to-r from-[#d4af37] to-[#c5a028] hover:from-[#e5c048] hover:to-[#d4af37] text-black font-bold text-xs rounded-xl shadow-lg shadow-[#d4af37]/20 flex items-center justify-center gap-2 transition-all transform active:scale-95 cursor-pointer mt-2"
              >
                <Lock className="w-4 h-4" />
                <span>{isLoading ? 'Verifying Credentials...' : 'Sign In with Credentials'}</span>
              </button>
            </form>

          </div>
        )}

        {/* TAB 2: REGISTER ACCOUNT */}
        {activeTab === 'register' && (
          <form onSubmit={handleRegister} className="relative z-10 space-y-3.5 text-left">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#a0a0a0]">Full Legal Name *</label>
              <input
                type="text"
                required
                value={regName}
                onChange={e => {
                  setRegName(e.target.value);
                  setErrorMessage('');
                }}
                placeholder="e.g. Olumide Johnson"
                className="w-full px-3.5 py-2 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37] transition-colors"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#a0a0a0]">Email Address *</label>
              <input
                type="email"
                required
                value={regEmail}
                onChange={e => {
                  setRegEmail(e.target.value);
                  setErrorMessage('');
                }}
                placeholder="olumide@example.com"
                className="w-full px-3.5 py-2 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37] transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#a0a0a0]">Password *</label>
                <div className="relative">
                  <input
                    type={showRegPassword ? 'text' : 'password'}
                    required
                    value={regPassword}
                    onChange={e => {
                      setRegPassword(e.target.value);
                      setErrorMessage('');
                    }}
                    placeholder="Min 6 chars"
                    className="w-full px-3 py-2 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37] transition-colors pr-8"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPassword(!showRegPassword)}
                    className="p-1 text-[#666] hover:text-[#bbb] absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    {showRegPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#a0a0a0]">Confirm Password *</label>
                <input
                  type={showRegPassword ? 'text' : 'password'}
                  required
                  value={regConfirmPassword}
                  onChange={e => {
                    setRegConfirmPassword(e.target.value);
                    setErrorMessage('');
                  }}
                  placeholder="Re-type password"
                  className="w-full px-3 py-2 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37] transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#a0a0a0]">Phone Number</label>
                <input
                  type="tel"
                  value={regPhone}
                  onChange={e => setRegPhone(e.target.value)}
                  placeholder="+234 803 000 0000"
                  className="w-full px-3 py-2 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37] transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#a0a0a0]">Account Type *</label>
                <select
                  value={regRole}
                  onChange={e => setRegRole(e.target.value as UserRole)}
                  className="w-full px-3 py-2 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37] transition-colors"
                >
                  <option value="buyer">Buyer / Investor</option>
                  <option value="agent">Licensed Realtor / Agent</option>
                  <option value="landlord">Property Developer</option>
                </select>
              </div>
            </div>

            {(regRole === 'agent' || regRole === 'landlord') && (
              <div className="space-y-1 animate-fade-in">
                <label className="text-xs font-semibold text-[#a0a0a0]">Agency / Firm Name</label>
                <input
                  type="text"
                  value={regAgency}
                  onChange={e => setRegAgency(e.target.value)}
                  placeholder="e.g. Apex Luxury Realty"
                  className="w-full px-3.5 py-2 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37] transition-colors"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-gradient-to-r from-[#d4af37] to-[#c5a028] hover:from-[#e5c048] hover:to-[#d4af37] text-black font-bold text-xs rounded-xl shadow-lg shadow-[#d4af37]/20 flex items-center justify-center gap-2 transition-all transform active:scale-95 cursor-pointer mt-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isLoading ? 'Creating Account...' : 'Complete Registration & Sign In'}</span>
            </button>
          </form>
        )}

        {/* Footer Navigation Switchers */}
        <div className="relative z-10 pt-4 border-t border-[#1f1f1f] flex items-center justify-between text-xs text-[#888]">
          <button
            onClick={() => navigateTo('explore')}
            className="hover:text-[#d4af37] transition-colors cursor-pointer"
          >
            ← Explore Marketplace
          </button>
          <button
            onClick={() => navigateTo('admin_panel', 'analytics')}
            className="hover:text-[#d4af37] transition-colors flex items-center gap-1 cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Admin Portal →</span>
          </button>
        </div>

      </div>
    </div>
  );
};
