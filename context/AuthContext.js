import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { isAuthenticated, getCurrentUser, login as authLogin, signup as authSignup, logout as authLogout } from '../services/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getCurrentUser());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setUser(getCurrentUser());
    setReady(true);
  }, []);

  const login = async (payload) => {
    const res = await authLogin(payload);
    setUser(res.user);
    return res;
  };

  const signup = async (payload) => {
    const res = await authSignup(payload);
    setUser(res.user);
    return res;
  };

  const logout = () => {
    authLogout();
    setUser(null);
  };

  const value = useMemo(() => ({ user, authenticated: isAuthenticated(), login, signup, logout, ready }), [user, ready]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}


