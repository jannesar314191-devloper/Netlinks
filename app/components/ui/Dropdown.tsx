"use client";

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
interface DropdownProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: 'left' | 'right';
  width?: string | number;
  className?: string;
  contentClassName?: string;
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}
export function Dropdown({
  trigger,
  children,
  align = 'right',
  width = 220,
  className,
  contentClassName,
  isOpen: controlledIsOpen,
  onOpenChange
}: DropdownProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;
  const setIsOpen = (value: boolean) => {
    if (!isControlled) {
      setInternalIsOpen(value);
    }
    onOpenChange?.(value);
  };
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node))
      {
        setIsOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);
  return (
    <div
      className={cn('relative inline-block text-left', className)}
      ref={dropdownRef}>

      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>

      <AnimatePresence>
        {isOpen &&
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
            y: -5
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            scale: 0.95,
            y: -5
          }}
          transition={{
            duration: 0.1,
            ease: 'easeOut'
          }}
          className={cn(
            'absolute z-50 mt-2 origin-top-right rounded-xl bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none',
            align === 'right' ? 'right-0' : 'left-0',
            contentClassName
          )}
          style={{
            width
          }}>

            <div className="py-1" role="menu" aria-orientation="vertical">
              {children}
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}
export function DropdownItem({
  children,
  onClick,
  className,
  icon,
  danger = false






}: {children: React.ReactNode;onClick?: () => void;className?: string;icon?: React.ReactNode;danger?: boolean;}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex w-full items-center px-4 py-2 text-sm transition-colors',
        danger ?
        'text-red-600 hover:bg-red-50' :
        'text-gray-700 hover:bg-gray-50 hover:text-gray-900',
        className
      )}
      role="menuitem">

      {icon &&
      <span
        className={cn(
          'mr-2 h-4 w-4',
          danger ? 'text-red-500' : 'text-gray-400'
        )}>

          {icon}
        </span>
      }
      {children}
    </button>);

}
export function DropdownDivider() {
  return <div className="my-1 h-px bg-gray-100" />;
}
export function DropdownHeader({ children }: {children: React.ReactNode;}) {
  return (
    <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
      {children}
    </div>);

}