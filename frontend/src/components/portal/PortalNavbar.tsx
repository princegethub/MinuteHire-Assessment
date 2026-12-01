'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/authContext';
import { API_BASE_URL } from '@/lib/api';
import { LogOut, Home, Shield, GraduationCap, School, BookOpen, KeyRound } from 'lucide-react';

export default function PortalNavbar() {
  const { user, logout, quickLoginAs, permissions } = useAuth();

  const getRoleBadge = (role?: string) => {
    switch (role) {
      case 'ADMIN':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 border border-purple-200">
            <Shield className="w-3 h-3" /> Admin
          </span>
        );
      case 'TEACHER':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">
            <School className="w-3 h-3" /> Teacher
          </span>
        );
      case 'STUDENT':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
            <GraduationCap className="w-3 h-3" /> Student
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-neutral-200 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand & Home */}
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 group" title="Return to Hirely Landing Page">
            <div className="w-8 h-8 rounded-lg bg-neutral-900 flex items-center justify-center text-white font-bold text-sm">
              H
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-neutral-900 text-base leading-none">
                MinuteHire Portal
              </span>
              <span className="text-[10px] text-neutral-500 font-medium">
                Task 2: RBAC + AI Voice
              </span>
            </div>
          </Link>

          <Link
            href="/"
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 text-xs text-neutral-600 hover:text-neutral-900 bg-neutral-100 hover:bg-neutral-200 rounded-md transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Hirely Landing</span>
          </Link>
        </div>

        {/* Center: Quick Switch Roles for Evaluator */}
        <div className="hidden lg:flex items-center gap-1.5 p-1 bg-neutral-100 rounded-lg text-xs font-medium">
          <span className="text-neutral-400 px-2 text-[11px]">Switch Role:</span>
          <button
            onClick={() => quickLoginAs('STUDENT')}
            className={`px-2.5 py-1 rounded-md transition-all ${
              user?.role === 'STUDENT'
                ? 'bg-white text-emerald-700 shadow-2xs font-semibold'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Student
          </button>
          <button
            onClick={() => quickLoginAs('TEACHER')}
            className={`px-2.5 py-1 rounded-md transition-all ${
              user?.role === 'TEACHER'
                ? 'bg-white text-blue-700 shadow-2xs font-semibold'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Teacher
          </button>
          <button
            onClick={() => quickLoginAs('ADMIN')}
            className={`px-2.5 py-1 rounded-md transition-all ${
              user?.role === 'ADMIN'
                ? 'bg-white text-purple-700 shadow-2xs font-semibold'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Admin
          </button>
        </div>

        {/* Right: User Profile, Permissions Count & Logout */}
        <div className="flex items-center gap-3">
          {user && (
            <div className="flex items-center gap-2.5">
              <div className="text-right hidden sm:block">
                <div className="text-xs font-semibold text-neutral-900 leading-tight">
                  {user.name}
                </div>
                <div className="text-[11px] text-neutral-500">{user.email}</div>
              </div>
              {getRoleBadge(user.role)}
              <span
                className="hidden xl:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono bg-neutral-100 text-neutral-700 border border-neutral-200"
                title={permissions.join(', ')}
              >
                <KeyRound className="w-3 h-3 text-neutral-500" />
                {permissions.length} perms
              </span>
            </div>
          )}

          <a
            href={`${API_BASE_URL}/swagger`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200 rounded-md border border-neutral-300/80 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 text-neutral-500" />
            <span>Swagger API</span>
          </a>

          <button
            onClick={logout}
            className="p-1.5 rounded-lg text-neutral-500 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Log out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
