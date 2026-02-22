import React from 'react';
import { ArrowUpRight, ArrowDownRight, MoreHorizontal } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { cn } from '../../lib/utils';
interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
}
export function MetricCard({
  title,
  value,
  change,
  trend,
  icon
}: MetricCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
            {icon}
          </div>
          <button className="text-gray-400 hover:text-gray-600">
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        </div>

        <div className="mt-4 flex items-center text-xs font-medium">
          <span
            className={cn(
              'flex items-center px-2 py-1 rounded-full',
              trend === 'up' && 'text-emerald-700 bg-emerald-50',
              trend === 'down' && 'text-rose-700 bg-rose-50',
              trend === 'neutral' && 'text-gray-600 bg-gray-100'
            )}>

            {trend === 'up' ?
            <ArrowUpRight className="h-3 w-3 mr-1" /> :

            <ArrowDownRight className="h-3 w-3 mr-1" />
            }
            {change}
          </span>
          <span className="ml-2 text-gray-400">vs last month</span>
        </div>
      </CardContent>
    </Card>);

}