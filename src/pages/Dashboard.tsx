import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Briefcase, 
  AlertTriangle, 
  Download, 
  ChevronRight,
  Plus
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { motion } from 'motion/react';
import { AnalyticsData } from '../types';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/analytics')
      .then(res => res.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Sticky Sub-Header Filters */}
      <section className="sticky top-0 z-20 bg-background/95 backdrop-blur-md py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold px-3">Department</span>
            <select className="bg-transparent border-none text-sm font-semibold text-on-surface focus:ring-0 cursor-pointer">
              <option>All Departments</option>
              <option>Engineering</option>
              <option>Product</option>
              <option>Sales</option>
              <option>Marketing</option>
            </select>
          </div>
          <div className="w-px h-8 bg-outline-variant/30 hidden sm:block"></div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold px-3">Job Role</span>
            <select className="bg-transparent border-none text-sm font-semibold text-on-surface focus:ring-0 cursor-pointer">
              <option>All Roles</option>
              <option>Senior Engineer</option>
              <option>PM Lead</option>
              <option>Account Exec</option>
            </select>
          </div>
          <div className="w-px h-8 bg-outline-variant/30 hidden sm:block"></div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold px-3">Date Range</span>
            <select className="bg-transparent border-none text-sm font-semibold text-on-surface focus:ring-0 cursor-pointer">
              <option>Last 30 Days</option>
              <option>Last Quarter</option>
              <option>Year to Date</option>
              <option>All Time</option>
            </select>
          </div>
        </div>
        <button className="flex items-center gap-2 velocity-gradient text-on-primary px-6 py-2.5 rounded-xl font-semibold text-sm shadow-lg shadow-primary/20 active:scale-95 transition-transform">
          <Plus className="w-4 h-4" />
          Create Job Opening
        </button>
      </section>

      {/* KPI Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KpiCard 
          title="Candidates" 
          value={data.totalCandidates.toLocaleString()} 
          trend="+12%" 
          trendUp={true} 
          subtitle="Total active pipeline" 
        />
        <KpiCard 
          title="Avg Time-to-Hire" 
          value={`${data.avgTimeToHire} Days`} 
          trend="-4%" 
          trendUp={false} 
          subtitle="vs. 22 days industry avg" 
        />
        <KpiCard 
          title="Conversion Rate" 
          value={`${data.conversionRate}%`} 
          trend="-0.8%" 
          trendUp={false} 
          subtitle="Applied to Hired ratio" 
        />
        <KpiCard 
          title="Active Openings" 
          value={data.activeRoles.toString()} 
          icon={<Briefcase className="w-5 h-5 text-primary" />} 
          subtitle="Across 4 departments" 
        />
        <div className="bg-error-container/10 p-6 rounded-xl border border-error/5 hover:bg-error-container/20 transition-all group">
          <p className="text-[11px] font-bold text-error uppercase tracking-widest mb-2 flex items-center gap-2">
            <AlertTriangle className="w-3 h-3 fill-current" />
            Bottleneck
          </p>
          <h3 className="text-lg font-bold text-on-error-container leading-tight">Technical Interview</h3>
          <p className="text-2xl font-black text-on-error-container mt-1">8 Days Avg</p>
          <p className="text-[10px] text-on-error-container/70 mt-1 font-medium group-hover:underline cursor-pointer">View candidates stalled →</p>
        </div>
      </section>

      {/* Main Visualizations Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Hiring Funnel */}
        <div className="lg:col-span-8 bg-surface-container-lowest p-8 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-xl font-bold text-on-surface">Candidate Funnel Velocity</h2>
              <p className="text-sm text-on-surface-variant">Progression and drop-off analysis across stages</p>
            </div>
            <button className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
              DOWNLOAD PDF <Download className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-6">
            {data.funnel.map((item, idx) => (
              <React.Fragment key={item.stage}>
                <div className="relative">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-on-surface">{idx + 1}. {item.stage}</span>
                    <span className="text-sm font-bold text-on-surface">{item.count.toLocaleString()} <span className="text-xs font-medium text-on-surface-variant">({item.percentage}%)</span></span>
                  </div>
                  <div className="h-10 w-full bg-surface-container-low rounded-lg relative overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percentage}%` }}
                      transition={{ duration: 1, delay: idx * 0.1 }}
                      className="h-full bg-primary relative"
                    >
                      <div className="absolute inset-0 bg-white/10 opacity-50"></div>
                    </motion.div>
                  </div>
                </div>
                {idx < data.funnel.length - 1 && (
                  <div className="flex justify-center -my-2 py-2">
                    <div className="bg-surface-container-low px-3 py-1 rounded-full border border-outline-variant/20 text-[10px] font-bold text-on-surface-variant">
                      {Math.round(100 - (data.funnel[idx + 1].count / item.count * 100))}% Drop-off
                    </div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Stage Durations */}
        <div className="lg:col-span-4 bg-surface-container-lowest p-8 rounded-xl shadow-sm">
          <h2 className="text-lg font-bold text-on-surface mb-2">Avg Days per Stage</h2>
          <p className="text-xs text-on-surface-variant mb-8">Identifying workflow latency</p>
          <div className="space-y-8">
            {data.stageDurations.map((item) => (
              <div key={item.stage} className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-on-surface uppercase">
                  <span>{item.stage}</span>
                  <span>{item.days} Days</span>
                </div>
                <div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.days / 10) * 100}%` }}
                    className={cn(
                      "h-full rounded-full",
                      item.days > 7 ? "bg-error" : "bg-primary/60"
                    )}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 bg-surface-container-low p-4 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-on-surface">Insight</p>
                <p className="text-[10px] text-on-surface-variant leading-tight">Lag in Technical Interview is primarily due to interviewer availability in Engineering.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Charts Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Source Performance */}
        <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-lg font-bold text-on-surface">Source Performance</h2>
            <div className="flex gap-2">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase">Volume</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-indigo-200"></div>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase">Quality</span>
              </div>
            </div>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.sourcePerformance} layout="vertical" margin={{ left: 40 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="source" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600 }} />
                <Tooltip cursor={{ fill: 'transparent' }} />
                <Bar dataKey="volume" stackId="a" fill="#4d44e3" radius={[0, 0, 0, 0]} barSize={20} />
                <Bar dataKey="quality" stackId="a" fill="#e2dfff" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Hiring Velocity */}
        <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm">
          <h2 className="text-lg font-bold text-on-surface mb-2">Hiring Velocity</h2>
          <p className="text-xs text-on-surface-variant mb-8">Recruitment volume over last 6 months</p>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.hiringVelocity}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#98b1f2" opacity={0.2} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#445d99' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#445d99' }} />
                <Tooltip cursor={{ fill: '#f2f3ff' }} />
                <Bar dataKey="count" fill="#4d44e3" radius={[4, 4, 0, 0]} barSize={30}>
                  {data.hiringVelocity.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === data.hiringVelocity.length - 1 ? '#4d44e3' : '#d2d0ff'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function KpiCard({ title, value, trend, trendUp, subtitle, icon }: any) {
  return (
    <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
      <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">{title}</p>
      <div className="flex items-end justify-between">
        <h3 className="text-3xl font-bold text-on-surface leading-none">{value}</h3>
        {trend && (
          <span className={cn(
            "text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1",
            trendUp ? "text-emerald-600 bg-emerald-50" : "text-rose-600 bg-rose-50"
          )}>
            {trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend}
          </span>
        )}
        {icon}
      </div>
      <p className="text-[10px] text-on-surface-variant mt-2 font-medium">{subtitle}</p>
    </div>
  );
}
