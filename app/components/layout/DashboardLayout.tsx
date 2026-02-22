"use client";

import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { cn } from '../../lib/utils';
export function DashboardLayout({ children }: {children: React.ReactNode;}) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        toggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)} />


      <Header isSidebarCollapsed={isSidebarCollapsed} />

      <main
        className={cn(
          'pt-24 pb-12 px-6 transition-all duration-300 min-h-screen',
          isSidebarCollapsed ? 'ml-20' : 'ml-64'
        )}>

        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>);

}