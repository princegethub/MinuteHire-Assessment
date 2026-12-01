'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/authService';
import { User, UserRole } from '@/types/portal';

export type { UserRole, User };

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  permissions: string[];
  hasPermission: (permission: string) => boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  register: (input: {
    name: string;
    email: string;
    password: string;
    role: Extract<UserRole, 'STUDENT' | 'TEACHER'>;
  }) => Promise<{ success: boolean; message?: string }>;
  quickLoginAs: (role: UserRole) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const PRESET_CREDENTIALS: Record<UserRole, { email: string; pass: string }> = {
  ADMIN: { email: 'admin@minutehire.com', pass: 'Admin@123' },
  TEACHER: { email: 'teacher@minutehire.com', pass: 'Teacher@123' },
  STUDENT: { email: 'student@minutehire.com', pass: 'Student@123' },
};

function getRoleHomeRoute(role: UserRole): string {
  if (role === 'ADMIN') return '/portal/admin';
  if (role === 'TEACHER') return '/portal/teacher';
  return '/portal/student';
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const persistSession = useCallback(
    (nextToken: string, nextUser: User, permissions?: string[]) => {
      const normalizedUser: User = {
        ...nextUser,
        permissions: permissions ?? nextUser.permissions ?? [],
      };
      setToken(nextToken);
      setUser(normalizedUser);
      localStorage.setItem('minutehire_token', nextToken);
      localStorage.setItem('minutehire_user', JSON.stringify(normalizedUser));
      return normalizedUser;
    },
    []
  );

  const clearSession = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('minutehire_token');
    localStorage.removeItem('minutehire_user');
  }, []);

  useEffect(() => {
    let active = true;

    async function hydrateSession() {
      const savedToken = localStorage.getItem('minutehire_token');
      const savedUser = localStorage.getItem('minutehire_user');

      if (!savedToken || !savedUser) {
        if (active) setLoading(false);
        return;
      }

      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      } catch {
        clearSession();
        if (active) setLoading(false);
        return;
      }

      // Sync live user & RBAC permissions from /api/auth/me
      const profileRes = await authService.getProfile();
      if (!active) return;

      if (profileRes.success && profileRes.user) {
        persistSession(savedToken, profileRes.user, profileRes.user.permissions);
      } else if (profileRes.statusCode === 401) {
        clearSession();
      }

      setLoading(false);
    }

    void hydrateSession();
    return () => {
      active = false;
    };
  }, [clearSession, persistSession]);

  const login = async (email: string, password: string) => {
    const res = await authService.login(email, password);

    if (res.success && res.token && res.user) {
      const loggedInUser = persistSession(res.token, res.user, res.permissions);
      router.push(getRoleHomeRoute(loggedInUser.role));
      return { success: true };
    }

    return { success: false, message: res.message || 'Login failed' };
  };

  const register = async (input: {
    name: string;
    email: string;
    password: string;
    role: Extract<UserRole, 'STUDENT' | 'TEACHER'>;
  }) => {
    const res = await authService.register(input);

    if (res.success && res.token && res.user) {
      const createdUser = persistSession(res.token, res.user, res.permissions);
      router.push(getRoleHomeRoute(createdUser.role));
      return { success: true };
    }

    return { success: false, message: res.message || 'Registration failed' };
  };

  const quickLoginAs = async (role: UserRole) => {
    const creds = PRESET_CREDENTIALS[role];
    return await login(creds.email, creds.pass);
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch {
      // Best-effort server revocation; always clear local session
    }
    clearSession();
    router.push('/portal/login');
  };

  const permissions = useMemo(() => user?.permissions ?? [], [user?.permissions]);
  const hasPermission = useCallback(
    (permission: string) => permissions.includes(permission),
    [permissions]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        permissions,
        hasPermission,
        login,
        register,
        quickLoginAs,
        logout,
        isAuthenticated: !!user,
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
