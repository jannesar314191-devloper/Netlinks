"use client";
import React, { useState } from 'react';
import { Search, Menu } from 'lucide-react';
import { cn } from '../../lib/utils';
import { NotificationPanel } from '../notifications/NotificationPanel';
import { UserMenu } from './UserMenu';
import { CommandPalette } from '../ui/CommandPalette';
interface HeaderProps {
  isSidebarCollapsed: boolean;
  onMenuClick?: () => void;
}
export function Header({ isSidebarCollapsed, onMenuClick }: HeaderProps) {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  return (
    <>
      <header
        className={cn(
          'fixed top-0 right-0 z-20 h-16 bg-white/80 backdrop-blur-md border-b border-gray-200 transition-all duration-300 px-6 flex items-center justify-between',
          isSidebarCollapsed ? 'left-20' : 'left-64'
        )}>

        {/* Left: Breadcrumbs / Search */}
        <div className="flex items-center gap-4 flex-1">
          <button onClick={onMenuClick} className="lg:hidden p-2 text-gray-600">
            <Menu className="h-5 w-5" />
          </button>

          <div className="hidden md:flex items-center text-sm text-gray-500">
            <span className="hover:text-gray-900 cursor-pointer">
              Dashboard
            </span>
            <span className="mx-2">/</span>
            <span className="font-medium text-gray-900">Overview</span>
          </div>

          <div
            className="max-w-md w-full ml-4 hidden md:block relative group cursor-pointer"
            onClick={() => setIsCommandPaletteOpen(true)}>

            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400 group-hover:text-indigo-500 transition-colors" />
            </div>
            <div className="block w-full pl-10 pr-12 py-1.5 border border-gray-200 rounded-lg leading-5 bg-gray-50 text-gray-500 sm:text-sm transition-all hover:bg-white hover:border-gray-300">
              Search...
            </div>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <span className="text-gray-400 text-xs border border-gray-200 rounded px-1.5 py-0.5 bg-white">
                ⌘K
              </span>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          <NotificationPanel />

          <div className="h-6 w-px bg-gray-200 mx-1" />

          <UserMenu />
        </div>
      </header>

      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)} />

    </>);

}