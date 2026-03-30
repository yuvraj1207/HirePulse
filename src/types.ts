export interface Candidate {
  id: string;
  name: string;
  email: string;
  role: string;
  stage: string;
  source: string;
  status: string;
  appliedAt: string;
  history: StageHistory[];
}

export interface StageHistory {
  stage: string;
  timestamp: string;
}

export interface Job {
  id: string;
  title: string;
  department: string;
  status: string;
  candidatesCount: number;
  velocity: string;
}

export interface AnalyticsData {
  totalCandidates: number;
  activeRoles: number;
  avgTimeToHire: number;
  conversionRate: number;
  funnel: { stage: string; count: number; percentage: number }[];
  stageDurations: { stage: string; days: number }[];
  sourcePerformance: { source: string; volume: number; quality: number }[];
  hiringVelocity: { month: string; count: number }[];
}
