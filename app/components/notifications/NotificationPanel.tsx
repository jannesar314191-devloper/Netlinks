"use client";
import React, { useState } from 'react';
import { Bell, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';
import {
  Dropdown,
  DropdownHeader,
  DropdownItem,
  DropdownDivider } from
'../ui/Dropdown';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';
interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'info' | 'success' | 'warning';
  read: boolean;
}
const mockNotifications: Notification[] = [
{
  id: '1',
  title: 'New user registered',
  description: 'Sarah Smith has joined the workspace.',
  time: '2 min ago',
  type: 'info',
  read: false
},
{
  id: '2',
  title: 'Export completed',
  description: 'Your data export is ready to download.',
  time: '1 hour ago',
  type: 'success',
  read: false
},
{
  id: '3',
  title: 'Subscription warning',
  description: 'Your payment method is expiring soon.',
  time: '5 hours ago',
  type: 'warning',
  read: true
},
{
  id: '4',
  title: 'System update',
  description: 'Maintenance scheduled for tonight.',
  time: '1 day ago',
  type: 'info',
  read: true
}];

export function NotificationPanel() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const unreadCount = notifications.filter((n) => !n.read).length;
  const markAllAsRead = () => {
    setNotifications(
      notifications.map((n) => ({
        ...n,
        read: true
      }))
    );
  };
  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'info':
        return <Info className="h-4 w-4 text-blue-500" />;
      case 'success':
        return <CheckCircle className="h-4 w-4 text-emerald-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-amber-500" />;
    }
  };
  return (
    <Dropdown
      width={380}
      trigger={
      <div className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 &&
        <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
        }
        </div>
      }>

      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <h3 className="font-semibold text-gray-900">Notifications</h3>
        {unreadCount > 0 &&
        <button
          onClick={markAllAsRead}
          className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">

            Mark all as read
          </button>
        }
      </div>

      <div className="max-h-[400px] overflow-y-auto">
        {notifications.length === 0 ?
        <div className="py-8 text-center text-gray-500">
            <Bell className="h-8 w-8 mx-auto mb-2 text-gray-300" />
            <p className="text-sm">No notifications</p>
          </div> :

        <div className="divide-y divide-gray-50">
            {notifications.map((notification) =>
          <div
            key={notification.id}
            className={cn(
              'flex gap-3 px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer',
              !notification.read && 'bg-indigo-50/30'
            )}>

                <div className="mt-0.5 flex-shrink-0">
                  {getIcon(notification.type)}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-start">
                    <p
                  className={cn(
                    'text-sm font-medium',
                    !notification.read ? 'text-gray-900' : 'text-gray-700'
                  )}>

                      {notification.title}
                    </p>
                    <span className="text-xs text-gray-400 whitespace-nowrap ml-2">
                      {notification.time}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 line-clamp-2">
                    {notification.description}
                  </p>
                </div>
                {!notification.read &&
            <div className="flex-shrink-0 mt-2">
                    <div className="h-2 w-2 bg-indigo-600 rounded-full" />
                  </div>
            }
              </div>
          )}
          </div>
        }
      </div>

      <div className="p-2 border-t border-gray-100 bg-gray-50 rounded-b-xl">
        <Button variant="ghost" size="sm" className="w-full text-xs h-8">
          View all notifications
        </Button>
      </div>
    </Dropdown>);

}