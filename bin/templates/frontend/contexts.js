// Frontend context templates

export const authContextTemplate = () => `import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import apiClient from '../api/apiClient';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ─── Verify session on mount (cookie-based) ───────────────
  const verifySession = useCallback(async () => {
    try {
      const { data } = await apiClient.get('/auth/me');
      if (data.success) {
        setUser(data.user);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    verifySession();
  }, [verifySession]);

  // Listen for global sign-out events (from API interceptor)
  useEffect(() => {
    const handleSignout = () => {
      setUser(null);
    };
    window.addEventListener('auth:signout', handleSignout);
    return () => window.removeEventListener('auth:signout', handleSignout);
  }, []);

  // ─── Login Handler ────────────────────────────────────────
  const login = async (email, password) => {
    const { data } = await apiClient.post('/auth/login', { email, password });
    if (data.success) {
      setUser(data.user);
    }
    return data;
  };

  // ─── Register Handler ─────────────────────────────────────
  const register = async (name, email, password) => {
    const { data } = await apiClient.post('/auth/register', {
      name,
      email,
      password,
    });
    if (data.success) {
      setUser(data.user);
    }
    return data;
  };

  // ─── Logout Handler ───────────────────────────────────────
  const logout = async () => {
    try {
      await apiClient.post('/auth/logout');
    } catch {
      // Logout even if API fails
    }
    setUser(null);
  };

  // ─── Update user state after profile edit ─────────────────
  const updateUser = (updatedUser) => {
    setUser(updatedUser);
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateUser,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
`;

export const themeContextTemplate = () => `import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext(null);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    // Check localStorage first, then system preference
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
`;
