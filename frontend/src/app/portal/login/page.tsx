'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth, UserRole } from '@/lib/authContext';
import { API_BASE_URL } from '@/lib/api';
import {
  Shield,
  School,
  GraduationCap,
  ArrowLeft,
  ArrowRight,
  Lock,
  Mail,
  BookOpen,
  User as UserIcon,
} from 'lucide-react';

type AuthMode = 'login' | 'register';

export default function LoginPage() {
  const { login, register, quickLoginAs, loading } = useAuth();
  const [mode, setMode] = useState<AuthMode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Extract<UserRole, 'STUDENT' | 'TEACHER'>>('STUDENT');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const res =
      mode === 'login'
        ? await login(email, password)
        : await register({ name, email, password, role });

    setSubmitting(false);
    if (!res.success) {
      setError(res.message || 'Authentication failed');
    }
  };

  const handleQuickLogin = async (targetRole: UserRole) => {
    setError('');
    setSubmitting(true);
    const res = await quickLoginAs(targetRole);
    setSubmitting(false);
    if (!res.success) {
      setError(res.message || 'Quick login failed');
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md mb-6 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Hirely SaaS</span>
        </Link>

        <a
          href={`${API_BASE_URL}/swagger`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-neutral-900 bg-white px-2.5 py-1 rounded-md border border-neutral-200 transition-colors shadow-2xs"
        >
          <BookOpen className="w-3 h-3 text-neutral-500" />
          <span>Swagger API</span>
        </a>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <div className="mx-auto w-12 h-12 rounded-xl bg-neutral-900 flex items-center justify-center text-white font-bold text-xl shadow-sm">
            H
          </div>
          <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
            {mode === 'login' ? 'Sign in to Assessment Portal' : 'Create Portal Account'}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-neutral-500">
            Task 2: PostgreSQL RBAC, Permissions &amp; AI Voice Pipeline
          </p>
        </div>

        <div className="mt-8 bg-white p-6 sm:p-8 rounded-2xl border border-neutral-200 shadow-sm space-y-6">
          {/* 1-Click Role Login for Evaluator */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3 text-center">
              ⚡ Evaluator 1-Click Demo Logins
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => void handleQuickLogin('STUDENT')}
                disabled={submitting || loading}
                className="p-3 rounded-xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100 text-left transition-all group active:scale-95 flex flex-col justify-between"
              >
                <GraduationCap className="w-5 h-5 text-emerald-600 mb-2" />
                <div>
                  <div className="text-xs font-bold text-emerald-950">Student</div>
                  <div className="text-[10px] text-emerald-700">Voice Q&amp;A</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => void handleQuickLogin('TEACHER')}
                disabled={submitting || loading}
                className="p-3 rounded-xl border border-blue-200 bg-blue-50/70 hover:bg-blue-100 text-left transition-all group active:scale-95 flex flex-col justify-between"
              >
                <School className="w-5 h-5 text-blue-600 mb-2" />
                <div>
                  <div className="text-xs font-bold text-blue-950">Teacher</div>
                  <div className="text-[10px] text-blue-700">Pedagogy AI</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => void handleQuickLogin('ADMIN')}
                disabled={submitting || loading}
                className="p-3 rounded-xl border border-purple-200 bg-purple-50/70 hover:bg-purple-100 text-left transition-all group active:scale-95 flex flex-col justify-between"
              >
                <Shield className="w-5 h-5 text-purple-600 mb-2" />
                <div>
                  <div className="text-xs font-bold text-purple-950">Admin</div>
                  <div className="text-[10px] text-purple-700">Logs &amp; RBAC</div>
                </div>
              </button>
            </div>
          </div>

          {/* Login / Register Mode Switch */}
          <div className="grid grid-cols-2 p-1 bg-neutral-100 rounded-lg text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`py-1.5 rounded-md transition-all ${
                mode === 'login'
                  ? 'bg-white text-neutral-900 shadow-2xs'
                  : 'text-neutral-500 hover:text-neutral-800'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`py-1.5 rounded-md transition-all ${
                mode === 'register'
                  ? 'bg-white text-neutral-900 shadow-2xs'
                  : 'text-neutral-500 hover:text-neutral-800'
              }`}
            >
              Register
            </button>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Johnson"
                      className="w-full pl-9 pr-3 py-2 text-sm bg-neutral-50 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:bg-white text-neutral-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) =>
                      setRole(e.target.value as Extract<UserRole, 'STUDENT' | 'TEACHER'>)
                    }
                    className="w-full px-3 py-2 text-sm bg-neutral-50 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:bg-white text-neutral-900"
                  >
                    <option value="STUDENT">Student (Voice AI Companion)</option>
                    <option value="TEACHER">Teacher (AI Teaching Assistant)</option>
                  </select>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">
                Email address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@minutehire.com"
                  className="w-full pl-9 pr-3 py-2 text-sm bg-neutral-50 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:bg-white text-neutral-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  minLength={mode === 'register' ? 6 : 1}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2 text-sm bg-neutral-50 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:bg-white text-neutral-900"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || loading}
              className="w-full py-2.5 rounded-lg text-sm font-semibold text-white bg-neutral-900 hover:bg-neutral-800 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-xs"
            >
              <span>
                {submitting
                  ? 'Authenticating...'
                  : mode === 'login'
                  ? 'Sign In'
                  : 'Create Account'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-2 text-[11px] text-neutral-500 bg-neutral-50 p-3 rounded-lg border border-neutral-200">
            <div className="font-semibold text-neutral-700 mb-1">
              Pre-seeded Credentials:
            </div>
            <div>
              Admin: <code>admin@minutehire.com</code> / <code>Admin@123</code>
            </div>
            <div>
              Teacher: <code>teacher@minutehire.com</code> / <code>Teacher@123</code>
            </div>
            <div>
              Student: <code>student@minutehire.com</code> / <code>Student@123</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
