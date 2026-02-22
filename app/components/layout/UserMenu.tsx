"use client";
import React from 'react';
import {
  User,
  Settings,
  CreditCard,
  LogOut,
  ChevronDown,
  HelpCircle } from
'lucide-react';
import {
  Dropdown,
  DropdownItem,
  DropdownDivider,
  DropdownHeader } from
'../ui/Dropdown';
export function UserMenu() {
  return (
    <Dropdown
      width={240}
      trigger={
      <button className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-full hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-200 group">
          <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-medium text-sm group-hover:bg-indigo-200 transition-colors">
            JD
          </div>
          <div className="hidden sm:flex flex-col items-start mr-1">
            <span className="text-xs font-semibold text-gray-900 group-hover:text-indigo-700 transition-colors">
              John Doe
            </span>
            <span className="text-[10px] text-gray-500">Admin</span>
          </div>
          <ChevronDown className="h-4 w-4 text-gray-400 hidden sm:block group-hover:text-gray-600 transition-colors" />
        </button>
      }>

      <div className="px-4 py-3 border-b border-gray-100 mb-1">
        <p className="text-sm font-medium text-gray-900">John Doe</p>
        <p className="text-xs text-gray-500 truncate">john.doe@acmecorp.com</p>
      </div>

      <DropdownItem icon={<User />}>View Profile</DropdownItem>
      <DropdownItem icon={<Settings />}>Account Settings</DropdownItem>
      <DropdownItem icon={<CreditCard />}>Billing & Plans</DropdownItem>

      <DropdownDivider />

      <DropdownItem icon={<HelpCircle />}>Help & Support</DropdownItem>

      <DropdownDivider />

      <DropdownItem icon={<LogOut />} danger>
        Sign Out
      </DropdownItem>
    </Dropdown>);

}