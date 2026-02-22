"use client";
import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Settings,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  CreditCard } from
'lucide-react';
import { cn } from '../../lib/utils';
import { WorkspaceSwitcher } from './WorkspaceSwitcher';
interface SidebarProps {
  isCollapsed: boolean;
  toggleCollapse: () => void;
}
export function Sidebar({ isCollapsed, toggleCollapse }: SidebarProps) {
  const [activeItem, setActiveItem] = useState('Overview');
  const navItems = [
  {
    name: 'Overview',
    icon: LayoutDashboard,
    group: 'General'
  },
  {
    name: 'Analytics',
    icon: BarChart3,
    group: 'General'
  },
  {
    name: 'Users',
    icon: Users,
    group: 'Management'
  },
  {
    name: 'Billing',
    icon: CreditCard,
    group: 'Management'
  },
  {
    name: 'Settings',
    icon: Settings,
    group: 'System'
  }];

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-30 h-screen bg-white border-r border-gray-200 transition-all duration-300 ease-in-out flex flex-col',
        isCollapsed ? 'w-20' : 'w-64'
      )}>

      {/* Workspace Switcher */}
      <div className="h-16 flex items-center px-4 border-b border-gray-100">
        <WorkspaceSwitcher isCollapsed={isCollapsed} />
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6 px-3 space-y-6">
        <div className="space-y-1">
          {navItems.map((item) =>
          <button
            key={item.name}
            onClick={() => setActiveItem(item.name)}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors relative group',
              activeItem === item.name ?
              'bg-indigo-50 text-indigo-600' :
              'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            )}
            title={isCollapsed ? item.name : undefined}>

              <item.icon
              className={cn(
                'h-5 w-5 flex-shrink-0',
                activeItem === item.name ?
                'text-indigo-600' :
                'text-gray-500 group-hover:text-gray-700'
              )} />

              <span
              className={cn(
                'transition-opacity duration-200 whitespace-nowrap',
                isCollapsed ? 'opacity-0 w-0 hidden' : 'opacity-100'
              )}>

                {item.name}
              </span>

              {/* Active Indicator */}
              {activeItem === item.name &&
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-indigo-600 rounded-r-full" />
            }
            </button>
          )}
        </div>
      </div>

      {/* Collapse Toggle */}
      <div className="p-4 border-t border-gray-100">
        <button
          onClick={toggleCollapse}
          className="w-full flex items-center justify-center p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors">

          {isCollapsed ?
          <ChevronRight className="h-5 w-5" /> :

          <ChevronLeft className="h-5 w-5" />
          }
        </button>
      </div>
    </aside>);

}