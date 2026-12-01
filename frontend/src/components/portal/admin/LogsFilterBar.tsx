'use client';

import React from 'react';
import { Search } from 'lucide-react';

interface LogsFilterBarProps {
  searchTerm: string;
  roleFilter: string;
  inputTypeFilter: string;
  onSearchChange: (value: string) => void;
  onRoleChange: (value: string) => void;
  onInputTypeChange: (value: string) => void;
}

export default function LogsFilterBar({
  searchTerm,
  roleFilter,
  inputTypeFilter,
  onSearchChange,
  onRoleChange,
  onInputTypeChange,
}: LogsFilterBarProps) {
  return (
    <div className="bg-white p-4 rounded-xl border border-neutral-200/80 shadow-2xs flex flex-wrap items-center gap-3">
      <div className="relative flex-1 min-w-[220px]">
        <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-2.5" />
        <input
          type="text"
          placeholder="Search prompt, answer, user name..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-3 py-1.5 text-xs bg-neutral-50 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:bg-white text-neutral-900"
        />
      </div>

      <div className="flex items-center gap-1.5 text-xs">
        <span className="text-neutral-500">Role:</span>
        <select
          value={roleFilter}
          onChange={(e) => onRoleChange(e.target.value)}
          className="bg-neutral-50 border border-neutral-200 rounded-lg px-2.5 py-1.5 text-neutral-800 text-xs focus:outline-none focus:ring-2 focus:ring-neutral-900"
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Student</option>
          <option value="TEACHER">Teacher</option>
          <option value="ADMIN">Admin</option>
        </select>
      </div>

      <div className="flex items-center gap-1.5 text-xs">
        <span className="text-neutral-500">Input:</span>
        <select
          value={inputTypeFilter}
          onChange={(e) => onInputTypeChange(e.target.value)}
          className="bg-neutral-50 border border-neutral-200 rounded-lg px-2.5 py-1.5 text-neutral-800 text-xs focus:outline-none focus:ring-2 focus:ring-neutral-900"
        >
          <option value="">All Inputs</option>
          <option value="VOICE">Voice only</option>
          <option value="TEXT">Text only</option>
        </select>
      </div>
    </div>
  );
}
