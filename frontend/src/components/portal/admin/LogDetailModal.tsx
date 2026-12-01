'use client';

import React from 'react';
import { FileCode, X } from 'lucide-react';
import { ActivityLogItem } from '@/types/portal';

interface LogDetailModalProps {
  log: ActivityLogItem | null;
  onClose: () => void;
}

function formatMetadata(raw: string | null): string | null {
  if (!raw) return null;
  try {
    return JSON.stringify(JSON.parse(raw), null, 2);
  } catch {
    return raw;
  }
}

export default function LogDetailModal({ log, onClose }: LogDetailModalProps) {
  if (!log) return null;

  const formattedMetadata = formatMetadata(log.metadata);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-neutral-200 max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
          <div className="flex items-center gap-2">
            <FileCode className="w-5 h-5 text-neutral-700" />
            <h3 className="font-bold text-neutral-900 text-base">
              Interaction Audit Details
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="my-4 space-y-3 overflow-y-auto pr-1 text-xs">
          <div>
            <span className="font-semibold text-neutral-500 block mb-1">
              User &amp; Role:
            </span>
            <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200 text-neutral-900">
              {log.user_name || 'Anonymous'} ({log.user_email || 'N/A'}) — Role:{' '}
              <b>{log.role}</b> | Status: <b>{log.status}</b>
            </div>
          </div>

          <div>
            <span className="font-semibold text-neutral-500 block mb-1">
              User Prompt (Input):
            </span>
            <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200 text-neutral-900 whitespace-pre-wrap">
              {log.request_prompt}
            </div>
          </div>

          <div>
            <span className="font-semibold text-neutral-500 block mb-1">
              AI Response (Output):
            </span>
            <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200 text-neutral-900 whitespace-pre-wrap">
              {log.response_text}
            </div>
          </div>

          {formattedMetadata && (
            <div>
              <span className="font-semibold text-neutral-500 block mb-1">
                Execution &amp; RAG Metadata:
              </span>
              <pre className="p-2.5 rounded-lg bg-neutral-900 text-neutral-200 font-mono text-[11px] overflow-x-auto">
                {formattedMetadata}
              </pre>
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-neutral-200 text-right">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-neutral-900 text-white text-xs font-semibold hover:bg-neutral-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
