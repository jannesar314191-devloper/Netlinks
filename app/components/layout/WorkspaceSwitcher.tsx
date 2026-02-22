"use client";
import React, { useState } from 'react';
import { Check, Plus, ChevronsUpDown, Building2 } from 'lucide-react';
import {
  Dropdown,
  DropdownItem,
  DropdownDivider,
  DropdownHeader } from
'../ui/Dropdown';
import { cn } from '../../lib/utils';
interface Workspace {
  id: string;
  name: string;
  plan: string;
  initial: string;
}
const workspaces: Workspace[] = [
{
  id: '1',
  name: 'Acme Corp',
  plan: 'Enterprise',
  initial: 'A'
},
{
  id: '2',
  name: 'Stark Ind',
  plan: 'Pro',
  initial: 'S'
},
{
  id: '3',
  name: 'Wayne Ent',
  plan: 'Free',
  initial: 'W'
}];

interface WorkspaceSwitcherProps {
  isCollapsed: boolean;
}
export function WorkspaceSwitcher({ isCollapsed }: WorkspaceSwitcherProps) {
  const [activeWorkspace, setActiveWorkspace] = useState(workspaces[0]);
  return (
    <Dropdown
      width={260}
      align="left"
      trigger={
      <button
        className={cn(
          'flex items-center gap-3 w-full p-2 rounded-lg hover:bg-gray-100 transition-colors text-left group',
          isCollapsed ? 'justify-center' : ''
        )}>

          <div className="flex-shrink-0 h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-sm group-hover:bg-indigo-700 transition-colors">
            {activeWorkspace.initial}
          </div>

          {!isCollapsed &&
        <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-900 truncate">
                  {activeWorkspace.name}
                </span>
                <ChevronsUpDown className="h-4 w-4 text-gray-400" />
              </div>
              <span className="text-xs text-gray-500 truncate block">
                {activeWorkspace.plan} Plan
              </span>
            </div>
        }
        </button>
      }>

      <DropdownHeader>My Workspaces</DropdownHeader>

      {workspaces.map((workspace) =>
      <DropdownItem
        key={workspace.id}
        onClick={() => setActiveWorkspace(workspace)}
        className="justify-between">

          <div className="flex items-center gap-3">
            <div className="h-6 w-6 rounded bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-600">
              {workspace.initial}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium">{workspace.name}</span>
              <span className="text-[10px] text-gray-500">
                {workspace.plan}
              </span>
            </div>
          </div>
          {activeWorkspace.id === workspace.id &&
        <Check className="h-4 w-4 text-indigo-600" />
        }
        </DropdownItem>
      )}

      <DropdownDivider />

      <DropdownItem icon={<Plus className="h-4 w-4" />}>
        Create Workspace
      </DropdownItem>
    </Dropdown>);

}