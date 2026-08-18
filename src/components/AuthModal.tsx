import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import {
  X,
  ShieldCheck,
  User,
  Mail,
  Lock,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Building2,
  Phone,
  Briefcase,
  Eye,
  EyeOff,
  UserPlus,
  UserCheck,
  AlertCircle
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    activeModal,
    setActiveModal,
    loginWithCredentials,
    registerUser,
    loginWithGoogle,
    isEmailAdmin,
    showToast
  } = useApp();

  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  
  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<UserRole>('buyer');
  const [agencyName, setAgencyName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showGooglePicker, setShowGooglePicker] = useState(false);

  if (activeModal !== 'auth_login') return null;

  const isAdminEmailTyped = isEmailAdmin(email);

  const resetFormErrors = () => {
    setErrorMessage('');
  };

  const handleFillCredentials = (demoEmail: string, demoPass: string, demoRole: UserRole = 'buyer') => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setConfirmPassword(demoPass);
    setRole(demoRole);
    setErrorMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setErrorMessage('Please enter your email address.');
      return;
    }

    if (mode === 'register') {
      if (!name.trim()) {
        setErrorMessage('Please provide your full legal name.');
        return;
      }
      if (!password || password.length < 6) {
        setErrorMessage('Password must be at least 6 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMessage('Passwords do not match. Please re-type your password.');
        return;
      }

      setIsLoading(true);
      setTimeout(() => {
        registerUser({
          name: name.trim(),
          email: cleanEmail,
          password: password,
          phone: phone.trim() || '+234 800 123 4567',
          role: role,
          agencyName: agencyName.trim() || undefined,
          bio: `${role === 'agent' ? 'Licensed Realtor' : role === 'landlord' ? 'Property Developer & Landlord' : 'Luxury Property Buyer'} registered on EstateHaven.`
        });
        setIsLoading(false);
        setActiveModal('none');
      }, 400);

    } else {
      // Sign in mode
      setIsLoading(true);
      setTimeout(() => {
        const res = loginWithCredentials(cleanEmail, password);
        setIsLoading(false);
        if (!res.success) {
          setErrorMessage(res.message);
        } else {
          setActiveModal('none');
        }
      }, 400);
    }
  };

  const handleExecuteGoogleLogin = (chosenEmail: string, chosenName: string, chosenAvatar: string, chosenRole?: UserRole) => {
    setIsLoading(true);
    setTimeout(() => {
      loginWithGoogle({
        email: chosenEmail,
        name: chosenName,
        avatar: chosenAvatar,
        role: chosenRole || 'buyer'
      });
      setIsLoading(false);
      setShowGooglePicker(false);
    }, 450);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-[#0d0d0d] border border-[#222] rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 text-left max-h-[92vh] overflow-y-auto">
        
        {/* Background glow */}
        <div className={`absolute top-0 right-0 w-64 h-64 blur-[90px] rounded-full pointer-events-none transition-colors ${
          isAdminEmailTyped ? 'bg-[#d4af37]/15' : 'bg-amber-500/10'
        }`} />

        {/* Close button */}
        <button
          onClick={() => {
            setActiveModal('none');
            setShowGooglePicker(false);
          }}
          className="absolute top-5 right-5 p-2 rounded-xl text-[#777] hover:text-[#f0f0f0] hover:bg-[#1a1a1a] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Title */}
        <div className="text-center space-y-2 mb-4">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-[#d4af37] to-[#8c7320] flex items-center justify-center text-black shadow-lg shadow-[#d4af37]/20">
            {isAdminEmailTyped ? <ShieldCheck className="w-6 h-6" /> : <Building2 className="w-6 h-6" />}
          </div>

          <div>
            <h3 className="text-xl font-serif font-bold text-[#f5f5f5]">
              {isAdminEmailTyped
                ? 'Executive Administrator Access'
                : mode === 'signin'
                ? 'Sign In with Credentials'
                : 'Create an Account'}
            </h3>
            <p className="text-xs text-[#888888] mt-1">
              {isAdminEmailTyped
                ? 'Executive credentials recognized. Direct access to governance.'
                : mode === 'signin'
                ? 'Enter your registered email & password to access your portal.'
                : 'Register your profile to manage saved properties, bookings, and listings.'}
            </p>
          </div>
        </div>

        {/* Mode switcher tabs (Sign In vs Register) */}
        {!isAdminEmailTyped && (
          <div className="flex bg-[#141414] p-1 rounded-2xl border border-[#222] mb-4">
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                resetFormErrors();
              }}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                mode === 'signin'
                  ? 'bg-[#d4af37] text-black shadow-md'
                  : 'text-[#888] hover:text-[#e0e0e0]'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('register');
                resetFormErrors();
              }}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                mode === 'register'
                  ? 'bg-[#d4af37] text-black shadow-md'
                  : 'text-[#888] hover:text-[#e0e0e0]'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Create Account</span>
            </button>
          </div>
        )}

        {/* Google 1-Click Login Option */}
        {!isAdminEmailTyped && !showGooglePicker && (
          <div className="mb-4 space-y-2">
            <button
              type="button"
              onClick={() => setShowGooglePicker(true)}
              className="w-full py-2.5 px-4 bg-[#161616] hover:bg-[#1f1f1f] text-[#f0f0f0] border border-[#2b2b2b] hover:border-[#d4af37]/50 rounded-2xl text-xs font-bold flex items-center justify-center gap-3 transition-all cursor-pointer shadow-sm group"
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
              <span className="text-[10px] uppercase font-bold text-[#666]">or use email credentials</span>
              <div className="flex-1 h-[1px] bg-[#222]" />
            </div>
          </div>
        )}

        {/* GOOGLE ACCOUNT CHOOSER OVERLAY */}
        {showGooglePicker && (
          <div className="mb-4 p-4 bg-[#141414] rounded-2xl border border-[#2a2a2a] space-y-3 animate-fade-in">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span className="text-xs font-bold text-[#f0f0f0]">Select Google Account</span>
              </div>
              <button
                type="button"
                onClick={() => setShowGooglePicker(false)}
                className="text-[11px] text-[#888] hover:text-[#eee] cursor-pointer"
              >
                Back
              </button>
            </div>

            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => handleExecuteGoogleLogin(
                  'ucheodiaka@gmail.com',
                  'Uche Odiaka',
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
                  'admin'
                )}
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
                type="button"
                onClick={() => handleExecuteGoogleLogin(
                  'alex.rivera@example.com',
                  'Alex Rivera',
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
                  'buyer'
                )}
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

        {/* Demo Quick Fill Chip Strip */}
        <div className="mb-4 p-2.5 bg-[#141414] rounded-2xl border border-[#222] space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-[#888]">
            <span className="font-semibold text-[#aaa]">Quick Demo Credentials:</span>
            <span className="text-[10px] text-[#666]">Click to auto-fill</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleFillCredentials('ucheodiaka@gmail.com', 'admin123', 'admin')}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-all text-left flex items-center gap-1.5 cursor-pointer ${
                email === 'ucheodiaka@gmail.com'
                  ? 'bg-[#d4af37]/20 text-[#d4af37] border-[#d4af37]/50'
                  : 'bg-[#181818] text-[#e0e0e0] border-[#292929] hover:border-[#d4af37]/30'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
              <div className="truncate">
                <span className="block truncate">Admin (Uche)</span>
                <span className="text-[9px] text-[#888] font-normal block">pass: admin123</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleFillCredentials('alex.rivera@example.com', 'password123', 'buyer')}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold border transition-all text-left flex items-center gap-1.5 cursor-pointer ${
                email === 'alex.rivera@example.com'
                  ? 'bg-[#222] text-[#d4af37] border-[#d4af37]/50'
                  : 'bg-[#181818] text-[#aaa] border-[#292929] hover:text-[#eee]'
              }`}
            >
              <User className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <div className="truncate">
                <span className="block truncate">Resident (Alex)</span>
                <span className="text-[9px] text-[#888] font-normal block">pass: password123</span>
              </div>
            </button>
          </div>
        </div>

        {/* Error Alert Box */}
        {errorMessage && (
          <div className="mb-3 p-3 bg-red-950/40 border border-red-800/60 rounded-xl flex items-start gap-2.5 text-red-300 text-xs animate-fade-in">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <p className="leading-snug">{errorMessage}</p>
          </div>
        )}

        {/* Main Sign In / Register Form */}
        <form onSubmit={handleSubmit} className="space-y-3 text-left">
          
          {/* Registration Extra Fields */}
          {mode === 'register' && !isAdminEmailTyped && (
            <div className="space-y-1 animate-fade-in">
              <label className="text-xs font-semibold text-[#999]">Full Legal Name *</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => {
                    setName(e.target.value);
                    resetFormErrors();
                  }}
                  placeholder="e.g. Olumide Johnson"
                  className="w-full px-3.5 py-2 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37] pl-9"
                />
                <User className="w-4 h-4 text-[#666] absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          {/* Email Address */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#999] flex items-center justify-between">
              <span>Email Address *</span>
              {isAdminEmailTyped && (
                <span className="text-[10px] text-[#d4af37] font-bold uppercase tracking-wider flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  Admin Account
                </span>
              )}
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={e => {
                  setEmail(e.target.value);
                  resetFormErrors();
                }}
                placeholder="e.g. user@estatehaven.com"
                className={`w-full px-3.5 py-2 bg-[#141414] rounded-xl border text-xs text-[#f0f0f0] focus:outline-none transition-colors pl-9 ${
                  isAdminEmailTyped
                    ? 'border-[#d4af37] ring-1 ring-[#d4af37]/30'
                    : 'border-[#262626] focus:border-[#d4af37]'
                }`}
              />
              <Mail className="w-4 h-4 text-[#666] absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Role & Phone Selection for Registration */}
          {mode === 'register' && !isAdminEmailTyped && (
            <>
              <div className="grid grid-cols-2 gap-2 animate-fade-in">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#999]">Account Role *</label>
                  <select
                    value={role}
                    onChange={e => setRole(e.target.value as UserRole)}
                    className="w-full px-3 py-2 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37]"
                  >
                    <option value="buyer">Buyer / Investor</option>
                    <option value="agent">Licensed Realtor</option>
                    <option value="landlord">Property Developer</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#999]">Phone Number</label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="+234 800 000"
                      className="w-full px-3 py-2 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37]"
                    />
                  </div>
                </div>
              </div>

              {(role === 'agent' || role === 'landlord') && (
                <div className="space-y-1 animate-fade-in">
                  <label className="text-xs font-semibold text-[#999]">Agency / Brokerage Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={agencyName}
                      onChange={e => setAgencyName(e.target.value)}
                      placeholder="e.g. Premier Coastal Realty"
                      className="w-full px-3.5 py-2 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37] pl-9"
                    />
                    <Briefcase className="w-4 h-4 text-[#666] absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              )}
            </>
          )}

          {/* Password Field */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <label className="font-semibold text-[#999]">
                {mode === 'register' ? 'Create Password *' : 'Password *'}
              </label>
              {mode === 'signin' && (
                <span className="text-[10px] text-[#777]">
                  Default demo: <span className="text-[#d4af37] font-mono">password123</span>
                </span>
              )}
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={e => {
                  setPassword(e.target.value);
                  resetFormErrors();
                }}
                placeholder="Enter your password"
                className="w-full px-3.5 py-2 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37] pl-9 pr-9"
              />
              <Lock className="w-4 h-4 text-[#666] absolute left-3 top-1/2 -translate-y-1/2" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="p-1 text-[#666] hover:text-[#bbb] absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Confirm Password Field (for Register Mode) */}
          {mode === 'register' && !isAdminEmailTyped && (
            <div className="space-y-1 animate-fade-in">
              <label className="text-xs font-semibold text-[#999]">Confirm Password *</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={e => {
                    setConfirmPassword(e.target.value);
                    resetFormErrors();
                  }}
                  placeholder="Re-type your password"
                  className="w-full px-3.5 py-2 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37] pl-9"
                />
                <Lock className="w-4 h-4 text-[#666] absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-2.5 font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all transform active:scale-95 cursor-pointer mt-4 ${
              isAdminEmailTyped
                ? 'bg-gradient-to-r from-[#d4af37] to-[#c5a028] text-black shadow-[#d4af37]/20'
                : 'bg-gradient-to-r from-[#d4af37] to-[#b39023] text-black shadow-[#d4af37]/15'
            }`}
          >
            {isAdminEmailTyped ? (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>{isLoading ? 'Authenticating...' : 'Sign In as Executive Administrator'}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>
                  {isLoading
                    ? 'Authenticating...'
                    : mode === 'signin'
                    ? 'Sign In with Credentials'
                    : 'Create Account & Sign In'}
                </span>
              </>
            )}
          </button>
        </form>

        {/* Footer switch for register vs sign in */}
        {!isAdminEmailTyped && (
          <div className="mt-4 pt-3 border-t border-[#1c1c1c] text-center text-xs text-[#888]">
            {mode === 'signin' ? (
              <p>
                Don't have an account yet?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    resetFormErrors();
                  }}
                  className="text-[#d4af37] font-semibold hover:underline cursor-pointer ml-1"
                >
                  Create New Account
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    resetFormErrors();
                  }}
                  className="text-[#d4af37] font-semibold hover:underline cursor-pointer ml-1"
                >
                  Sign In
                </button>
              </p>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
