'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Activity, KeyRound, RefreshCw } from 'lucide-react';
import { useAuth } from '@/lib/authContext';
import { adminService } from '@/services/adminService';
import { ActivityLogItem, ActivityStats, PaginationMeta } from '@/types/portal';
import PortalNavbar from '@/components/portal/PortalNavbar';
import PortalGuard from '@/components/portal/PortalGuard';
import StatsCards from '@/components/portal/admin/StatsCards';
import LogsFilterBar from '@/components/portal/admin/LogsFilterBar';
import LogsTable from '@/components/portal/admin/LogsTable';
import LogDetailModal from '@/components/portal/admin/LogDetailModal';
import RbacMatrixPanel from '@/components/portal/admin/RbacMatrixPanel';

type AdminTab = 'logs' | 'rbac';
const PAGE_SIZE = 20;

export default function AdminDashboardPage() {
  const { user, hasPermission } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>('logs');

  const [logs, setLogs] = useState<ActivityLogItem[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [stats, setStats] = useState<ActivityStats | null>(null);
  const [loading, setLoading] = useState(true);

  const [roleFilter, setRoleFilter] = useState('');
  const [inputTypeFilter, setInputTypeFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [offset, setOffset] = useState(0);
  const [selectedLog, setSelectedLog] = useState<ActivityLogItem | null>(null);

  const fetchLogs = useCallback(async () => {
    if (!user || !hasPermission('logs:read')) return;
    setLoading(true);

    const [logsRes, statsRes] = await Promise.all([
      adminService.getLogs({
        role: roleFilter,
        inputType: inputTypeFilter,
        search: searchTerm,
        limit: PAGE_SIZE,
        offset,
      }),
      hasPermission('logs:stats:read')
        ? adminService.getStats()
        : Promise.resolve({ success: false, stats: undefined }),
    ]);

    if (logsRes.success && logsRes.data) {
      setLogs(logsRes.data);
      setPagination(logsRes.pagination ?? null);
    }
    if (statsRes.success && statsRes.stats) {
      setStats(statsRes.stats);
    }

    setLoading(false);
  }, [user, hasPermission, roleFilter, inputTypeFilter, searchTerm, offset]);

  useEffect(() => {
    void fetchLogs();
  }, [fetchLogs]);

  const handleFilterChange = (setter: (v: string) => void) => (val: string) => {
    setOffset(0);
    setter(val);
  };

  return (
    <PortalGuard
      allowedRoles={['ADMIN']}
      requiredPermission="logs:read"
      loadingLabel="Authenticating admin session..."
      fallbackRoleToSwitch="ADMIN"
    >
      <div className="min-h-screen bg-neutral-50/70 flex flex-col">
        <PortalNavbar />

        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Header & Tab Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-800">
                  ADMIN ACCESS
                </span>
                <h1 className="text-2xl font-bold text-neutral-900">
                  Admin Governance Portal
                </h1>
              </div>
              <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                Audit trail of Student &amp; Teacher AI voice sessions and live PostgreSQL RBAC policy control.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <div className="inline-flex p-1 bg-white border border-neutral-200/90 rounded-xl shadow-2xs text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setActiveTab('logs')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                    activeTab === 'logs'
                      ? 'bg-neutral-900 text-white'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <Activity className="w-3.5 h-3.5" />
                  <span>Activity Logs</span>
                </button>
                {hasPermission('rbac:read') && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('rbac')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                      activeTab === 'rbac'
                        ? 'bg-neutral-900 text-white'
                        : 'text-neutral-600 hover:text-neutral-900'
                    }`}
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>RBAC Matrix</span>
                  </button>
                )}
              </div>

              {activeTab === 'logs' && (
                <button
                  onClick={() => void fetchLogs()}
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-neutral-200/90 hover:bg-neutral-100 text-xs font-medium text-neutral-700 shadow-2xs transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                  <span className="hidden sm:inline">Refresh</span>
                </button>
              )}
            </div>
          </div>

          <StatsCards stats={stats} />

          {activeTab === 'logs' ? (
            <>
              <LogsFilterBar
                searchTerm={searchTerm}
                roleFilter={roleFilter}
                inputTypeFilter={inputTypeFilter}
                onSearchChange={handleFilterChange(setSearchTerm)}
                onRoleChange={handleFilterChange(setRoleFilter)}
                onInputTypeChange={handleFilterChange(setInputTypeFilter)}
              />

              <LogsTable
                logs={logs}
                loading={loading}
                pagination={pagination}
                onSelectLog={setSelectedLog}
                onPageChange={setOffset}
              />
            </>
          ) : (
            <RbacMatrixPanel />
          )}
        </main>

        <LogDetailModal log={selectedLog} onClose={() => setSelectedLog(null)} />
      </div>
    </PortalGuard>
  );
}
