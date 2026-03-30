import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  Users, 
  ChevronRight,
  Plus,
  MoreVertical,
  Search,
  Filter
} from 'lucide-react';
import { motion } from 'motion/react';
import { Job } from '../types';
import { cn } from '../lib/utils';

export default function Jobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/jobs')
      .then(res => res.json())
      .then(setJobs)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-on-surface">Job Openings</h1>
          <p className="text-sm text-on-surface-variant">Manage your active and pending roles</p>
        </div>
        <button className="velocity-gradient text-on-primary px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 shadow-lg shadow-primary/20">
          <Plus className="w-4 h-4" />
          Create New Role
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10">
          <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest mb-4">Active Roles</p>
          <div className="flex items-center justify-between">
            <h3 className="text-3xl font-bold text-on-surface">12</h3>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Briefcase className="w-5 h-5" />
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10">
          <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest mb-4">Total Candidates</p>
          <div className="flex items-center justify-between">
            <h3 className="text-3xl font-bold text-on-surface">148</h3>
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
              <Users className="w-5 h-5" />
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10">
          <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest mb-4">Avg. Velocity</p>
          <div className="flex items-center justify-between">
            <h3 className="text-3xl font-bold text-on-surface">Fast</h3>
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
              <Clock className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {jobs.map((job) => (
          <div key={job.id} className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10 hover:border-primary/30 transition-all group overflow-hidden">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-surface-container-low flex items-center justify-center text-primary">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-on-surface group-hover:text-primary transition-colors">{job.title}</h3>
                    <p className="text-xs text-on-surface-variant font-medium">{job.department} • Remote</p>
                  </div>
                </div>
                <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-surface-container-low/50 p-3 rounded-lg">
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Candidates</p>
                  <p className="text-lg font-bold text-on-surface">{job.candidatesCount}</p>
                </div>
                <div className="bg-surface-container-low/50 p-3 rounded-lg">
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Status</p>
                  <span className={cn(
                    "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
                    job.status === 'Active' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                  )}>
                    {job.status}
                  </span>
                </div>
                <div className="bg-surface-container-low/50 p-3 rounded-lg">
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Velocity</p>
                  <p className={cn(
                    "text-sm font-bold",
                    job.velocity === 'Critical' ? "text-error" : "text-primary"
                  )}>{job.velocity}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-7 h-7 rounded-full border-2 border-surface-container-lowest bg-primary-container flex items-center justify-center text-[10px] font-bold text-primary">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                  <div className="w-7 h-7 rounded-full border-2 border-surface-container-lowest bg-surface-container-low flex items-center justify-center text-[10px] font-bold text-on-surface-variant">
                    +{job.candidatesCount - 3}
                  </div>
                </div>
                <button className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                  View Pipeline <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="h-1.5 w-full bg-surface-container-low">
              <div 
                className={cn(
                  "h-full",
                  job.velocity === 'Critical' ? "bg-error" : "bg-primary"
                )} 
                style={{ width: `${Math.min(job.candidatesCount * 4, 100)}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
