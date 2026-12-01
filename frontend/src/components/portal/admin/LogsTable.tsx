'use client';

import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  MessageSquare,
  Mic,
} from 'lucide-react';
import { ActivityLogItem, PaginationMeta } from '@/types/portal';

interface LogsTableProps {
  logs: ActivityLogItem[];
  loading: boolean;
  pagination: PaginationMeta | null;
  onSelectLog: (log: ActivityLogItem) => void;
  onPageChange: (nextOffset: number) => void;
}

export default function LogsTable({
  logs,
  loading,
  pagination,
  onSelectLog,
  onPageChange,
}: LogsTableProps) {
  return (
    <div className="bg-white rounded-xl border border-neutral-200/80 shadow-2xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-neutral-200 text-left text-xs">
          <thead className="bg-neutral-50 text-neutral-500 font-semibold uppercase tracking-wider">
            <tr>
              <th scope="col" className="px-4 py-3">
                User &amp; Role
              </th>
              <th scope="col" className="px-4 py-3">
                Type &amp; Status
              </th>
              <th scope="col" className="px-4 py-3">
                Interaction Prompt
              </th>
              <th scope="col" className="px-4 py-3">
                AI Response
              </th>
              <th scope="col" className="px-4 py-3">
                Timestamp
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                Details
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 bg-white">
            {logs.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-neutral-400">
                  {loading
                    ? 'Loading logs...'
                    : 'No interaction logs found matching criteria.'}
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log.id} className="hover:bg-neutral-50/70 transition-colors">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="font-semibold text-neutral-900">
                      {log.user_name || 'Anonymous'}
                    </div>
                    <div className="text-[11px] text-neutral-400">{log.user_email}</div>
                    <div className="mt-1">
                      <span
                        className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                          log.role === 'TEACHER'
                            ? 'bg-blue-100 text-blue-800'
                            : log.role === 'ADMIN'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {log.role}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap space-y-1">
                    <div>
                      {log.input_type === 'VOICE' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                          <Mic className="w-3 h-3" /> Voice
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-neutral-100 text-neutral-700 border border-neutral-200">
                          <MessageSquare className="w-3 h-3" /> Text
                        </span>
                      )}
                    </div>
                    <div>
                      <span
                        className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-mono ${
                          log.status === 'SUCCESS'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {log.status}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-3 max-w-xs">
                    <div className="line-clamp-2 text-neutral-800 font-medium">
                      {log.request_prompt}
                    </div>
                  </td>

                  <td className="px-4 py-3 max-w-sm">
                    <div className="line-clamp-2 text-neutral-600">{log.response_text}</div>
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap text-neutral-500 text-[11px]">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-neutral-400" />
                      <span>{new Date(log.timestamp).toLocaleString()}</span>
                    </div>
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    <button
                      onClick={() => onSelectLog(log)}
                      className="p-1.5 rounded-md text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
                      title="Inspect full JSON record"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {pagination && pagination.total > 0 && (
        <div className="px-4 py-3 border-t border-neutral-200/80 bg-neutral-50/70 flex items-center justify-between text-xs text-neutral-500">
          <div>
            Showing{' '}
            <span className="font-semibold text-neutral-800">
              {pagination.offset + 1}
            </span>
            –
            <span className="font-semibold text-neutral-800">
              {Math.min(pagination.offset + logs.length, pagination.total)}
            </span>{' '}
            of <span className="font-semibold text-neutral-800">{pagination.total}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={pagination.offset === 0 || loading}
              onClick={() =>
                onPageChange(Math.max(0, pagination.offset - pagination.limit))
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Prev
            </button>
            <button
              type="button"
              disabled={!pagination.hasMore || loading}
              onClick={() => onPageChange(pagination.offset + pagination.limit)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
