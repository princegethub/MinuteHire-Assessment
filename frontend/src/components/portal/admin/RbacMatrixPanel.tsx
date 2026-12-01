'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Check, KeyRound, RefreshCw, Shield } from 'lucide-react';
import { rbacService } from '@/services/rbacService';
import { useAuth } from '@/lib/authContext';
import { PermissionItem, RoleWithPermissions } from '@/types/portal';

export default function RbacMatrixPanel() {
  const { hasPermission } = useAuth();
  const canManage = hasPermission('rbac:manage');

  const [roles, setRoles] = useState<RoleWithPermissions[]>([]);
  const [permissions, setPermissions] = useState<PermissionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [banner, setBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );

  const loadMatrix = useCallback(async () => {
    setLoading(true);
    setBanner(null);

    const [rolesRes, permsRes] = await Promise.all([
      rbacService.listRoles(),
      rbacService.listPermissions(),
    ]);

    if (rolesRes.success && rolesRes.roles) {
      setRoles(rolesRes.roles);
    }
    if (permsRes.success && permsRes.permissions) {
      setPermissions(permsRes.permissions);
    }

    if (!rolesRes.success || !permsRes.success) {
      setBanner({
        type: 'err',
        text: rolesRes.message || permsRes.message || 'Failed to load RBAC matrix.',
      });
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    void loadMatrix();
  }, [loadMatrix]);

  const handleTogglePermission = async (
    role: RoleWithPermissions,
    permissionCode: string
  ) => {
    if (!canManage || savingKey) return;

    const currentCodes = new Set(role.permissions.map((p) => p.code));
    if (currentCodes.has(permissionCode)) {
      currentCodes.delete(permissionCode);
    } else {
      currentCodes.add(permissionCode);
    }

    const key = `${role.id}:${permissionCode}`;
    setSavingKey(key);
    setBanner(null);

    const res = await rbacService.syncRolePermissions(
      role.id,
      Array.from(currentCodes)
    );
    setSavingKey(null);

    if (res.success && res.role) {
      setRoles((prev) => prev.map((r) => (r.id === res.role!.id ? res.role! : r)));
      setBanner({
        type: 'ok',
        text: `Updated '${permissionCode}' for role ${role.name} in PostgreSQL.`,
      });
    } else {
      setBanner({
        type: 'err',
        text: res.message || 'Failed to update role permissions.',
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-xl border border-neutral-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-purple-600" />
            <h2 className="text-sm font-bold text-neutral-900">
              PostgreSQL RBAC Roles &amp; Permissions Matrix
            </h2>
          </div>
          <p className="text-xs text-neutral-500 mt-0.5">
            Live permissions from <code>roles</code>, <code>permissions</code>, and{' '}
            <code>role_permissions</code> tables. Toggle cells to test instant policy updates.
          </p>
        </div>

        <button
          onClick={() => void loadMatrix()}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-xs font-medium text-neutral-700 self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Reload Matrix</span>
        </button>
      </div>

      {banner && (
        <div
          className={`p-3 rounded-xl border text-xs ${
            banner.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          {banner.text}
        </div>
      )}

      {/* Role Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {roles.map((role) => (
          <div
            key={role.id}
            className="bg-white p-4 rounded-xl border border-neutral-200/80 shadow-2xs space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-900">
                <Shield className="w-3.5 h-3.5 text-purple-600" />
                {role.name}
              </span>
              <span className="text-[11px] font-mono bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded-full">
                {role.userCount} user{role.userCount === 1 ? '' : 's'} ·{' '}
                {role.permissions.length} perms
              </span>
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed">
              {role.description}
            </p>
          </div>
        ))}
      </div>

      {/* Permission Toggle Matrix */}
      <div className="bg-white rounded-xl border border-neutral-200/80 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-neutral-200 text-xs text-left">
            <thead className="bg-neutral-50 text-neutral-500 font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Permission Code</th>
                <th className="px-4 py-3">Resource / Action</th>
                <th className="px-4 py-3">Description</th>
                {roles.map((role) => (
                  <th key={role.id} className="px-4 py-3 text-center">
                    {role.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 bg-white">
              {loading && permissions.length === 0 ? (
                <tr>
                  <td
                    colSpan={3 + roles.length}
                    className="px-4 py-8 text-center text-neutral-400"
                  >
                    Loading RBAC policy matrix...
                  </td>
                </tr>
              ) : (
                permissions.map((perm) => (
                  <tr key={perm.id} className="hover:bg-neutral-50/70">
                    <td className="px-4 py-3 font-mono font-semibold text-neutral-900 whitespace-nowrap">
                      {perm.code}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded bg-neutral-100 text-neutral-700 font-mono text-[11px]">
                        {perm.resource}:{perm.action}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-neutral-600">{perm.description}</td>
                    {roles.map((role) => {
                      const active = role.permissions.some((p) => p.code === perm.code);
                      const isSaving = savingKey === `${role.id}:${perm.code}`;
                      return (
                        <td key={role.id} className="px-4 py-3 text-center">
                          <button
                            type="button"
                            disabled={!canManage || isSaving}
                            onClick={() => void handleTogglePermission(role, perm.code)}
                            title={
                              canManage
                                ? `Toggle ${perm.code} for ${role.name}`
                                : 'Requires rbac:manage permission'
                            }
                            className={`inline-flex items-center justify-center w-7 h-7 rounded-lg border transition-all ${
                              active
                                ? 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700'
                                : 'bg-white border-neutral-300 text-transparent hover:border-neutral-400'
                            } disabled:opacity-50`}
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
