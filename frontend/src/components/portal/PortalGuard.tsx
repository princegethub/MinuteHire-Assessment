'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '@/lib/authContext';
import { UserRole } from '@/types/portal';
import PortalNavbar from './PortalNavbar';

interface PortalGuardProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
  requiredPermission?: string;
  loadingLabel?: string;
  fallbackRoleToSwitch?: UserRole;
}

export default function PortalGuard({
  children,
  allowedRoles,
  requiredPermission,
  loadingLabel = 'Verifying session and RBAC permissions...',
  fallbackRoleToSwitch,
}: PortalGuardProps) {
  const { user, loading, hasPermission, quickLoginAs } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/portal/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 text-neutral-500 text-sm">
        {loadingLabel}
      </div>
    );
  }

  const roleMismatch =
    allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(user.role);
  const missingPerm =
    requiredPermission && !hasPermission(requiredPermission);

  if (roleMismatch || missingPerm) {
    const switchTarget = fallbackRoleToSwitch ?? allowedRoles?.[0];
    return (
      <div className="min-h-screen bg-neutral-100 flex flex-col">
        <PortalNavbar />
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white p-8 rounded-2xl border border-red-200 shadow-sm text-center">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-neutral-900 mb-2">403 Forbidden</h2>
            <p className="text-sm text-neutral-600 mb-4">
              Signed in as <span className="font-semibold text-neutral-900">{user.name}</span> (
              <span className="font-mono bg-neutral-100 px-1.5 py-0.5 rounded text-xs">
                {user.role}
              </span>
              ).
            </p>
            <div className="text-xs text-red-700 bg-red-50 border border-red-200/80 rounded-lg p-3 mb-6">
              {requiredPermission
                ? `Missing required permission: ${requiredPermission}`
                : `Requires role: ${allowedRoles?.join(' | ')}`}
            </div>
            {switchTarget && (
              <button
                onClick={() => quickLoginAs(switchTarget)}
                className="w-full py-2.5 rounded-lg bg-neutral-900 text-white text-sm font-semibold hover:bg-neutral-800 transition-colors shadow-xs"
              >
                Switch to {switchTarget} Account
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
