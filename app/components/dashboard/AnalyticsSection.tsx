"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area } from
'recharts';
const weeklyData = [
{
  name: 'Mon',
  value: 4000
},
{
  name: 'Tue',
  value: 3000
},
{
  name: 'Wed',
  value: 2000
},
{
  name: 'Thu',
  value: 2780
},
{
  name: 'Fri',
  value: 1890
},
{
  name: 'Sat',
  value: 2390
},
{
  name: 'Sun',
  value: 3490
}];

const growthData = [
{
  name: 'Jan',
  value: 1000
},
{
  name: 'Feb',
  value: 2000
},
{
  name: 'Mar',
  value: 1500
},
{
  name: 'Apr',
  value: 3000
},
{
  name: 'May',
  value: 2500
},
{
  name: 'Jun',
  value: 4000
},
{
  name: 'Jul',
  value: 5000
}];

export function AnalyticsSection() {
  const [activeTab, setActiveTab] = useState<'activity' | 'growth'>('activity');
  return (
    <Card className="col-span-4 lg:col-span-3">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle>Analytics Overview</CardTitle>
        <div className="flex bg-gray-100 p-1 rounded-lg">
          {['activity', 'growth'].map((tab) =>
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className="relative px-4 py-1.5 text-sm font-medium rounded-md transition-colors z-10 capitalize">

              {activeTab === tab &&
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 bg-white rounded-md shadow-sm border border-gray-200/50"
              transition={{
                type: 'spring',
                bounce: 0.2,
                duration: 0.6
              }} />

            }
              <span
              className={
              activeTab === tab ?
              'text-gray-900 relative z-10' :
              'text-gray-500 relative z-10 hover:text-gray-700'
              }>

                {tab}
              </span>
            </button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full mt-4">
          <AnimatePresence mode="wait">
            {activeTab === 'activity' ?
            <motion.div
              key="activity"
              initial={{
                opacity: 0,
                y: 10
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                y: -10
              }}
              transition={{
                duration: 0.2
              }}
              className="h-full w-full">

                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyData}>
                    <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#f3f4f6" />

                    <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: '#6b7280',
                      fontSize: 12
                    }}
                    dy={10} />

                    <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: '#6b7280',
                      fontSize: 12
                    }}
                    tickFormatter={(value) => `$${value}`} />

                    <Tooltip
                    cursor={{
                      fill: '#f9fafb'
                    }}
                    contentStyle={{
                      borderRadius: '8px',
                      border: 'none',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }} />

                    <Bar
                    dataKey="value"
                    fill="#4f46e5"
                    radius={[4, 4, 0, 0]}
                    barSize={40} />

                  </BarChart>
                </ResponsiveContainer>
              </motion.div> :

            <motion.div
              key="growth"
              initial={{
                opacity: 0,
                y: 10
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                y: -10
              }}
              transition={{
                duration: 0.2
              }}
              className="h-full w-full">

                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={growthData}>
                    <defs>
                      <linearGradient
                      id="colorValue"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1">

                        <stop
                        offset="5%"
                        stopColor="#4f46e5"
                        stopOpacity={0.3} />

                        <stop
                        offset="95%"
                        stopColor="#4f46e5"
                        stopOpacity={0} />

                      </linearGradient>
                    </defs>
                    <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#f3f4f6" />

                    <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: '#6b7280',
                      fontSize: 12
                    }}
                    dy={10} />

                    <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: '#6b7280',
                      fontSize: 12
                    }}
                    tickFormatter={(value) => `$${value}`} />

                    <Tooltip
                    contentStyle={{
                      borderRadius: '8px',
                      border: 'none',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }} />

                    <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#4f46e5"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorValue)" />

                  </AreaChart>
                </ResponsiveContainer>
              </motion.div>
            }
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>);

}