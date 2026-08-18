import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck,
  Lock,
  KeyRound,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Building2,
  Eye,
  EyeOff,
  AlertCircle
} from 'lucide-react';

export const AdminLoginView: React.FC = () => {
  const { loginAdmin, adminUser, navigateTo, isEmailAdmin, handleSmartEmailLogin } = useApp();
  const [email, setEmail] = useState('ucheodiaka@gmail.com');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    setTimeout(() => {
      if (isEmailAdmin(email)) {
        loginAdmin(email);
      } else {
        // Automatically route user to standard resident portal
        handleSmartEmailLogin(email);
      }
      setIsLoading(false);
    }, 500);
  };

  const handleQuickDemoLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      loginAdmin('ucheodiaka@gmail.com');
      setIsLoading(false);
    }, 400);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full space-y-8 bg-[#0d0d0d] p-8 sm:p-10 rounded-3xl border border-[#d4af37]/30 shadow-2xl relative overflow-hidden">
        
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/10 blur-[80px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#8c7320]/10 blur-[80px] rounded-full pointer-events-none" />

        <div className="relative z-10 text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#d4af37] to-[#8c7320] flex items-center justify-center text-black shadow-xl shadow-[#d4af37]/20">
            <ShieldCheck className="w-8 h-8" />
          </div>
          
          <div>
            <span className="px-2.5 py-0.5 bg-[#d4af37]/10 text-[#d4af37] text-[10px] font-bold uppercase tracking-wider rounded-lg border border-[#d4af37]/30">
              Executive Governance Portal
            </span>
            <h2 className="text-2xl font-serif font-bold text-[#f5f5f5] mt-2">
              EstateHaven Admin Sign In
            </h2>
            <p className="text-xs text-[#888888] mt-1">
              Restricted compliance system for title deed clearance and listing approvals.
            </p>
          </div>
        </div>

        {/* Quick Demo Access Badge */}
        <div className="relative z-10 p-4 bg-[#141414] rounded-2xl border border-[#222] space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#888] font-semibold">Designated Administrator:</span>
            <span className="text-[#d4af37] font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Verified Role
            </span>
          </div>

          <div className="flex items-center gap-3">
            <img
              src={adminUser.avatar}
              alt={adminUser.name}
              className="w-11 h-11 rounded-xl object-cover border border-[#d4af37]/40"
            />
            <div className="text-left text-xs">
              <h4 className="font-bold text-[#e0e0e0]">{adminUser.name}</h4>
              <p className="text-[#888] text-[11px]">{adminUser.email}</p>
              <p className="text-[#d4af37] text-[10px] uppercase font-bold tracking-wider mt-0.5">Chief Compliance Officer</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleQuickDemoLogin}
            disabled={isLoading}
            className="w-full py-2.5 bg-gradient-to-r from-[#d4af37] to-[#c5a028] hover:from-[#e5c048] hover:to-[#d4af37] text-black font-bold text-xs rounded-xl shadow-lg shadow-[#d4af37]/20 flex items-center justify-center gap-2 transition-all transform active:scale-95 cursor-pointer"
          >
            <KeyRound className="w-4 h-4" />
            <span>{isLoading ? 'Authenticating...' : 'One-Click Admin Sign In'}</span>
          </button>
        </div>

        {/* Manual Login Form */}
        <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
          <div className="relative flex items-center justify-center">
            <div className="border-t border-[#1f1f1f] w-full" />
            <span className="bg-[#0d0d0d] px-3 text-[11px] text-[#666] uppercase font-bold tracking-wider shrink-0">
              Or Enter Credentials
            </span>
            <div className="border-t border-[#1f1f1f] w-full" />
          </div>

          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1.5 text-left">
            <label className="text-xs font-semibold text-[#a0a0a0]">Admin Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37] transition-colors"
              placeholder="admin@estatehaven.com"
            />
          </div>

          <div className="space-y-1.5 text-left">
            <label className="text-xs font-semibold text-[#a0a0a0]">Security Passcode / Master Key</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 bg-[#141414] rounded-xl border border-[#262626] text-xs text-[#f0f0f0] focus:outline-none focus:border-[#d4af37] transition-colors pr-10"
                placeholder="Enter password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666] hover:text-[#aaa]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-[#1e1e1e] hover:bg-[#282828] text-[#e0e0e0] hover:text-[#d4af37] font-bold text-xs rounded-xl border border-[#333] transition-all flex items-center justify-center gap-2"
          >
            <Lock className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>{isLoading ? 'Verifying...' : 'Authenticate Admin Session'}</span>
          </button>
        </form>

        {/* Footer Navigation Switchers */}
        <div className="relative z-10 pt-4 border-t border-[#1f1f1f] flex items-center justify-between text-xs text-[#888]">
          <button
            onClick={() => navigateTo('explore')}
            className="hover:text-[#d4af37] transition-colors"
          >
            ← Explore Marketplace
          </button>
          <button
            onClick={() => navigateTo('user_dashboard', 'overview')}
            className="hover:text-[#d4af37] transition-colors"
          >
            Resident Portal →
          </button>
        </div>

      </div>
    </div>
  );
};
