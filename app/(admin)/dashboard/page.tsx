import React from 'react';
import {
  Users,
  DollarSign,
  TrendingUp,
  Activity,
  UserPlus,
  ShoppingCart,
  AlertCircle } from
'lucide-react';
import { Toaster } from 'sonner';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { MetricCard } from '../../components/dashboard/MetricCard';
import { AnalyticsSection } from '../../components/dashboard/AnalyticsSection';
import { UsersTable } from '../../components/users/UsersTable';
export default function DashboardPage() {
  return (
    <DashboardLayout>
      <Toaster position="top-right" richColors />
      <div className="space-y-8">
        {/* Header Section */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard Overview
          </h1>
          <p className="text-gray-500 mt-1">
            Welcome back, here's what's happening with your projects today.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Revenue"
            value="$45,231.89"
            change="+20.1%"
            trend="up"
            icon={<DollarSign className="h-5 w-5" />} />

          <MetricCard
            title="Active Users"
            value="2,350"
            change="+180.1%"
            trend="up"
            icon={<Users className="h-5 w-5" />} />

          <MetricCard
            title="Bounce Rate"
            value="12.23%"
            change="-4.5%"
            trend="up" // Positive because it went down
            icon={<Activity className="h-5 w-5" />} />

          <MetricCard
            title="Growth"
            value="+12.5%"
            change="+2.4%"
            trend="up"
            icon={<TrendingUp className="h-5 w-5" />} />

        </div>

        {/* Charts & Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <AnalyticsSection />

          {/* Side Card (e.g. Recent Activity or Quick Actions) */}
          <div className="col-span-1 space-y-6">
            <div className="bg-indigo-600 rounded-xl p-6 text-white shadow-lg shadow-indigo-200">
              <h3 className="font-semibold text-lg mb-2">Upgrade to Pro</h3>
              <p className="text-indigo-100 text-sm mb-4">
                Unlock advanced analytics and unlimited user seats.
              </p>
              <button className="w-full py-2 bg-white text-indigo-600 font-medium rounded-lg text-sm hover:bg-indigo-50 transition-colors">
                Upgrade Now
              </button>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">
                Recent Activity
              </h3>
              <div className="space-y-4">
                {[
                {
                  text: 'New user registered',
                  time: '2 min ago',
                  icon: UserPlus,
                  color: 'bg-blue-500'
                },
                {
                  text: 'New order received',
                  time: '15 min ago',
                  icon: ShoppingCart,
                  color: 'bg-emerald-500'
                },
                {
                  text: 'Server overload warning',
                  time: '1 hour ago',
                  icon: AlertCircle,
                  color: 'bg-amber-500'
                },
                {
                  text: 'Project updated',
                  time: '3 hours ago',
                  icon: Activity,
                  color: 'bg-purple-500'
                }].
                map((item, i) =>
                <div key={i} className="flex gap-3">
                    <div
                    className={`h-8 w-8 rounded-full ${item.color} flex items-center justify-center flex-shrink-0 text-white`}>

                      <item.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-800 font-medium">
                        {item.text}
                      </p>
                      <p className="text-xs text-gray-500">{item.time}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <UsersTable />
      </div>
    </DashboardLayout>);

}