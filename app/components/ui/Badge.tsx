import React from 'react';
import { cn } from '../../lib/utils';
interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?:
  'default' |
  'secondary' |
  'success' |
  'warning' |
  'danger' |
  'outline';
}
export function Badge({
  className,
  variant = 'default',
  ...props
}: BadgeProps) {
  const variants = {
    default: 'bg-indigo-100 text-indigo-700 border-transparent',
    secondary: 'bg-gray-100 text-gray-700 border-transparent',
    success: 'bg-emerald-100 text-emerald-700 border-transparent',
    warning: 'bg-amber-100 text-amber-700 border-transparent',
    danger: 'bg-rose-100 text-rose-700 border-transparent',
    outline: 'text-gray-700 border-gray-200'
  };
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
        variants[variant],
        className
      )}
      {...props} />);


}