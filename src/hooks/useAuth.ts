import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { User, UserRole } from '../types';

export interface UseAuthReturn {
  // Current user & authentication state
  currentUser: User;
  isUserLoggedIn: boolean;
  isAdminLoggedIn: boolean;
  
  // Admin checks & permissions
  isAdmin: boolean;
  canAccessAdmin: boolean;
  isEmailAdmin: (email?: string | null) => boolean;
  adminUser: User;
  
  // Actions
  loginUser: (email: string, password?: string) => boolean;
  logoutUser: () => void;
  registerUser: (name: string, email: string, role: UserRole, phone?: string, agencyName?: string) => User;
  loginAdmin: (passcodeOrEmail?: string) => boolean;
  logoutAdmin: () => void;
  handleSmartEmailLogin: (email: string, password?: string, preferredRole?: UserRole) => {
    success: boolean;
    role: 'admin' | 'user';
    message: string;
  };
}

/**
 * Custom authentication hook for EstateHaven.
 * Provides role verification, admin email checking, access control, and state synchronization.
 */
export const useAuth = (): UseAuthReturn => {
  const {
    currentUser,
    isUserLoggedIn,
    isAdminLoggedIn,
    adminUser,
    isEmailAdmin,
    loginUser,
    logoutUser,
    registerUser,
    loginAdmin,
    logoutAdmin,
    handleSmartEmailLogin
  } = useApp();

  // Strict check: current user is admin if email matches admin list or role is admin
  const isAdmin = useMemo(() => {
    if (!currentUser) return false;
    return isEmailAdmin(currentUser.email) || currentUser.role === 'admin';
  }, [currentUser, isEmailAdmin]);

  // Full administrative access allowed if user is recognized as admin AND active admin session is true
  const canAccessAdmin = useMemo(() => {
    return isAdmin && isAdminLoggedIn;
  }, [isAdmin, isAdminLoggedIn]);

  return {
    currentUser,
    isUserLoggedIn,
    isAdminLoggedIn,
    isAdmin,
    canAccessAdmin,
    isEmailAdmin,
    adminUser,
    loginUser,
    logoutUser,
    registerUser,
    loginAdmin,
    logoutAdmin,
    handleSmartEmailLogin
  };
};
