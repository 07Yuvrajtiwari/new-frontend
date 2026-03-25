/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { Users, UserCheck, Briefcase, Clock, TrendingUp, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "../../../lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/Card";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";

const mockData = [
  { name: "Mar 16", registrations: 45 },
  { name: "Mar 17", registrations: 52 },
  { name: "Mar 18", registrations: 48 },
  { name: "Mar 19", registrations: 61 },
  { name: "Mar 20", registrations: 55 },
  { name: "Mar 21", registrations: 67 },
  { name: "Mar 22", registrations: 72 },
];

const programmeData = [
  { name: "Pension", count: 1200 },
  { name: "Education", count: 850 },
  { name: "Health", count: 640 },
  { name: "Housing", count: 420 },
];

export default function AdminDashboard() {
  const stats = [
    { label: "Total Families", value: "12,458", icon: Users, trend: "+12%", color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Total Citizens", value: "48,291", icon: UserCheck, trend: "+8%", color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Active Programmes", value: "24", icon: Briefcase, trend: "0%", color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Pending Verifications", value: "156", icon: Clock, trend: "-5%", color: "text-amber-600", bg: "bg-amber-50" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text">System Overview</h1>
        <div className="text-sm text-text-muted">Last updated: Mar 23, 2026 06:24 AM</div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="hover:-translate-y-1 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={cn("rounded-xl p-3", stat.bg, stat.color)}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div className={cn(
                    "flex items-center text-xs font-bold",
                    stat.trend.startsWith('+') ? "text-success" : stat.trend === '0%' ? "text-text-muted" : "text-danger"
                  )}>
                    <TrendingUp className="mr-1 h-3 w-3" />
                    {stat.trend}
                  </div>
                </div>
                <p className="text-sm font-medium text-text-muted mb-1">{stat.label}</p>
                <h3 className="text-2xl font-bold text-text">{stat.value}</h3>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Registration Trend (Last 7 Days)
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="registrations" 
                  stroke="#0f4c81" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#0f4c81', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Programme Enrollment Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={programmeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="count" fill="#0f4c81" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
