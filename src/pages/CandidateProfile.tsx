import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Mail, 
  Phone, 
  Linkedin, 
  MapPin, 
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  MoreVertical,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { Candidate } from '../types';
import { format } from 'date-fns';
import { cn } from '../lib/utils';

const stages = [
  "Applied",
  "Screening",
  "Technical Interview",
  "Cultural Fit",
  "Final Round",
  "Offer Sent",
  "Hired"
];

export default function CandidateProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetch(`/api/candidates/${id}`)
      .then(res => res.json())
      .then(setCandidate)
      .finally(() => setLoading(false));
  }, [id]);

  const handleStageUpdate = async (newStage: string) => {
    setUpdating(true);
    try {
      const res = await fetch(`/api/candidates/${id}/stage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage: newStage })
      });
      const updated = await res.json();
      setCandidate(updated);
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="flex justify-center p-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>;
  if (!candidate) return <div className="p-20 text-center">Candidate not found</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <button 
          onClick={() => navigate('/candidates')}
          className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-semibold text-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Candidates
        </button>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-surface-container-low rounded-xl text-sm font-bold text-on-surface-variant hover:bg-surface-container-high transition-colors">
            Archive
          </button>
          <button className="px-4 py-2 velocity-gradient text-on-primary rounded-xl text-sm font-bold shadow-lg shadow-primary/20">
            Send Message
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Profile Info */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/10 text-center">
            <div className="w-24 h-24 rounded-full bg-primary-container mx-auto mb-6 flex items-center justify-center text-primary text-3xl font-bold border-4 border-white shadow-sm">
              {candidate.name.split(' ').map(n => n[0]).join('')}
            </div>
            <h1 className="text-2xl font-bold text-on-surface mb-1">{candidate.name}</h1>
            <p className="text-sm font-semibold text-primary mb-6">{candidate.role}</p>
            
            <div className="flex justify-center gap-4">
              <button className="p-2 bg-surface-container-low rounded-full text-on-surface-variant hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
              </button>
              <button className="p-2 bg-surface-container-low rounded-full text-on-surface-variant hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
              </button>
              <button className="p-2 bg-surface-container-low rounded-full text-on-surface-variant hover:text-primary transition-colors">
                <Linkedin className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 space-y-6">
            <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Details</h3>
            <div className="space-y-4">
              <DetailItem icon={<MapPin className="w-4 h-4" />} label="Location" value="San Francisco, CA" />
              <DetailItem icon={<Calendar className="w-4 h-4" />} label="Applied" value={format(new Date(candidate.appliedAt), 'MMM dd, yyyy')} />
              <DetailItem icon={<Clock className="w-4 h-4" />} label="Source" value={candidate.source} />
              <DetailItem icon={<AlertCircle className="w-4 h-4" />} label="Status" value={candidate.status} />
            </div>
          </div>

          <div className="bg-primary-container/20 p-6 rounded-xl border border-primary/10">
            <h3 className="text-xs font-bold text-primary uppercase tracking-widest mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-white/50 text-sm font-semibold text-on-primary-container flex items-center justify-between">
                Schedule Interview <ArrowRight className="w-4 h-4" />
              </button>
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-white/50 text-sm font-semibold text-on-primary-container flex items-center justify-between">
                Request Feedback <ArrowRight className="w-4 h-4" />
              </button>
              <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-white/50 text-sm font-semibold text-on-primary-container flex items-center justify-between">
                View Resume <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Pipeline & History */}
        <div className="lg:col-span-8 space-y-8">
          {/* Pipeline Stepper */}
          <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/10">
            <h3 className="text-lg font-bold text-on-surface mb-8">Hiring Pipeline</h3>
            <div className="relative flex justify-between">
              {/* Connector Line */}
              <div className="absolute top-5 left-0 w-full h-0.5 bg-surface-container-low z-0"></div>
              
              {stages.map((stage, idx) => {
                const currentIdx = stages.indexOf(candidate.stage);
                const isCompleted = idx < currentIdx;
                const isCurrent = idx === currentIdx;
                
                return (
                  <div key={stage} className="relative z-10 flex flex-col items-center gap-3">
                    <button 
                      disabled={updating}
                      onClick={() => handleStageUpdate(stage)}
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border-2",
                        isCompleted ? "bg-emerald-500 border-emerald-500 text-white" : 
                        isCurrent ? "bg-primary border-primary text-white shadow-lg shadow-primary/30 scale-110" : 
                        "bg-white border-outline-variant text-on-surface-variant hover:border-primary"
                      )}
                    >
                      {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <span className="text-xs font-bold">{idx + 1}</span>}
                    </button>
                    <span className={cn(
                      "text-[10px] font-bold uppercase tracking-tighter text-center w-16",
                      isCurrent ? "text-primary" : "text-on-surface-variant"
                    )}>
                      {stage}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Timeline History */}
          <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/10">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-lg font-bold text-on-surface">Activity History</h3>
              <button className="text-xs font-bold text-primary hover:underline">Add Note</button>
            </div>
            <div className="space-y-8 relative">
              {/* Vertical line */}
              <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-surface-container-low"></div>
              
              {candidate.history.slice().reverse().map((event, idx) => (
                <div key={idx} className="relative pl-12">
                  <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 rounded-full bg-primary border-4 border-white shadow-sm"></div>
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-bold text-on-surface">Moved to {event.stage}</p>
                      <p className="text-xs text-on-surface-variant font-medium mt-1">Updated by System Administrator</p>
                    </div>
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase bg-surface-container-low px-2 py-1 rounded">
                      {format(new Date(event.timestamp), 'MMM dd, HH:mm')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function DetailItem({ icon, label, value }: any) {
  return (
    <div className="flex items-center gap-3">
      <div className="text-on-surface-variant/60">{icon}</div>
      <div>
        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">{label}</p>
        <p className="text-sm font-semibold text-on-surface">{value}</p>
      </div>
    </div>
  );
}
