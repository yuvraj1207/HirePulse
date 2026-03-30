import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  ChevronLeft, 
  ChevronRight,
  UserPlus,
  ArrowUpDown,
  Mail,
  ExternalLink
} from 'lucide-react';
import { motion } from 'motion/react';
import { Candidate } from '../types';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

export default function Candidates() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetch('/api/candidates')
      .then(res => res.json())
      .then(setCandidates)
      .finally(() => setLoading(false));
  }, []);

  const filteredCandidates = candidates.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-on-surface">Candidate Management</h1>
          <p className="text-sm text-on-surface-variant">Track and manage your talent pipeline</p>
        </div>
        <button className="velocity-gradient text-on-primary px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 shadow-lg shadow-primary/20">
          <UserPlus className="w-4 h-4" />
          Add Candidate
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-4 h-4" />
          <input
            className="w-full pl-10 pr-4 py-2 bg-surface-container-low rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="Search by name, role, or email..."
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-low rounded-lg text-sm font-semibold text-on-surface-variant hover:bg-surface-container-high transition-colors">
          <Filter className="w-4 h-4" />
          Filters
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-low rounded-lg text-sm font-semibold text-on-surface-variant hover:bg-surface-container-high transition-colors">
          <ArrowUpDown className="w-4 h-4" />
          Sort
        </button>
      </div>

      {/* Table */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden border border-outline-variant/10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/20">
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">Candidate</th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">Applied Role</th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">Current Stage</th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">Source</th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">Date Applied</th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {filteredCandidates.map((candidate) => (
                <tr key={candidate.id} className="hover:bg-surface-container-low/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-primary font-bold text-sm">
                        {candidate.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-on-surface">{candidate.name}</p>
                        <p className="text-xs text-on-surface-variant">{candidate.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-on-surface">{candidate.role}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider",
                      getStageColor(candidate.stage)
                    )}>
                      {candidate.stage}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-semibold text-on-surface-variant">{candidate.source}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-medium text-on-surface-variant">
                      {format(new Date(candidate.appliedAt), 'MMM dd, yyyy')}
                    </p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link 
                        to={`/candidates/${candidate.id}`}
                        className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary-container/20 rounded-lg transition-all"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Link>
                      <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary-container/20 rounded-lg transition-all">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-6 py-4 bg-surface-container-low/30 border-t border-outline-variant/10 flex items-center justify-between">
          <p className="text-xs text-on-surface-variant font-medium">
            Showing <span className="font-bold text-on-surface">1</span> to <span className="font-bold text-on-surface">{filteredCandidates.length}</span> of <span className="font-bold text-on-surface">{filteredCandidates.length}</span> candidates
          </p>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg hover:bg-surface-container-high disabled:opacity-30" disabled>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 rounded-lg bg-primary text-on-primary text-xs font-bold">1</button>
            <button className="p-2 rounded-lg hover:bg-surface-container-high disabled:opacity-30" disabled>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function getStageColor(stage: string) {
  switch (stage) {
    case 'Applied': return 'bg-blue-100 text-blue-700';
    case 'Screening': return 'bg-purple-100 text-purple-700';
    case 'Technical Interview': return 'bg-amber-100 text-amber-700';
    case 'Cultural Fit': return 'bg-indigo-100 text-indigo-700';
    case 'Final Round': return 'bg-orange-100 text-orange-700';
    case 'Offer Sent': return 'bg-emerald-100 text-emerald-700';
    case 'Hired': return 'bg-green-100 text-green-700';
    default: return 'bg-slate-100 text-slate-700';
  }
}
