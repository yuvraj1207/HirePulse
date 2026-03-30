import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Database (In-memory for now, can be replaced with Firebase/Postgres)
  let candidates = [
    { id: "1", name: "Alex Rivera", email: "alex.r@example.com", role: "Senior Product Designer", stage: "Technical Interview", source: "LinkedIn", status: "Active", appliedAt: "2023-10-12T10:00:00Z", history: [
      { stage: "Applied", timestamp: "2023-10-12T10:00:00Z" },
      { stage: "Screening", timestamp: "2023-10-14T14:00:00Z" },
      { stage: "Technical Interview", timestamp: "2023-10-17T09:00:00Z" }
    ]},
    { id: "2", name: "Sarah Jenkins", email: "s.jenkins@talent.co", role: "Marketing Lead", stage: "Final Round", source: "Referral", status: "Active", appliedAt: "2023-10-10T11:00:00Z", history: [
      { stage: "Applied", timestamp: "2023-10-10T11:00:00Z" },
      { stage: "Screening", timestamp: "2023-10-12T15:00:00Z" },
      { stage: "Final Round", timestamp: "2023-10-15T10:00:00Z" }
    ]},
    { id: "3", name: "Marcus Low", email: "m.low@design.net", role: "Frontend Developer", stage: "Application Review", source: "Glassdoor", status: "On Hold", appliedAt: "2023-10-15T09:00:00Z", history: [
      { stage: "Applied", timestamp: "2023-10-15T09:00:00Z" }
    ]},
    { id: "4", name: "David Chen", email: "chen.d@cloud.com", role: "Backend Engineer", stage: "Cultural Fit", source: "Hired.com", status: "Active", appliedAt: "2023-10-08T14:00:00Z", history: [
      { stage: "Applied", timestamp: "2023-10-08T14:00:00Z" },
      { stage: "Screening", timestamp: "2023-10-10T10:00:00Z" },
      { stage: "Technical Interview", timestamp: "2023-10-12T11:00:00Z" },
      { stage: "Cultural Fit", timestamp: "2023-10-15T15:00:00Z" }
    ]},
    { id: "5", name: "Elena Rodriguez", email: "elena.rod@fintech.io", role: "Product Manager", stage: "Offer Sent", source: "LinkedIn", status: "Active", appliedAt: "2023-10-20T10:00:00Z", history: [
      { stage: "Applied", timestamp: "2023-10-20T10:00:00Z" },
      { stage: "Screening", timestamp: "2023-10-22T11:00:00Z" },
      { stage: "Offer Sent", timestamp: "2023-10-25T14:00:00Z" }
    ]}
  ];

  let jobs = [
    { id: "1", title: "Senior Software Engineer", department: "Engineering", status: "Active", candidatesCount: 14, velocity: "High" },
    { id: "2", title: "Senior Product Manager", department: "Product", status: "On Hold", candidatesCount: 4, velocity: "Stable" },
    { id: "3", title: "Lead UX/UI Designer", department: "Design", status: "Active", candidatesCount: 24, velocity: "Critical" },
    { id: "4", title: "DevOps Specialist", department: "Engineering", status: "Active", candidatesCount: 9, velocity: "Steady" }
  ];

  // API Routes
  app.get("/api/candidates", (req, res) => {
    res.json(candidates);
  });

  app.get("/api/candidates/:id", (req, res) => {
    const candidate = candidates.find(c => c.id === req.params.id);
    if (candidate) res.json(candidate);
    else res.status(404).json({ error: "Candidate not found" });
  });

  app.post("/api/candidates/:id/stage", (req, res) => {
    const { stage } = req.body;
    const index = candidates.findIndex(c => c.id === req.params.id);
    if (index !== -1) {
      candidates[index].stage = stage;
      candidates[index].history.push({ stage, timestamp: new Date().toISOString() });
      res.json(candidates[index]);
    } else {
      res.status(404).json({ error: "Candidate not found" });
    }
  });

  app.get("/api/jobs", (req, res) => {
    res.json(jobs);
  });

  app.get("/api/analytics", (req, res) => {
    // Simple dynamic analytics calculation
    const totalCandidates = candidates.length;
    const activeRoles = jobs.filter(j => j.status === "Active").length;
    
    // Mock analytics for the demo
    res.json({
      totalCandidates,
      activeRoles,
      avgTimeToHire: 18,
      conversionRate: 4.2,
      funnel: [
        { stage: "Applied", count: 2480, percentage: 100 },
        { stage: "Screening", count: 868, percentage: 35 },
        { stage: "Interview", count: 451, percentage: 18 },
        { stage: "Hired", count: 104, percentage: 4.2 }
      ],
      stageDurations: [
        { stage: "Sourcing", days: 2.4 },
        { stage: "Screening", days: 3.1 },
        { stage: "Technical Interview", days: 8.2 },
        { stage: "Offer Stage", days: 4.3 }
      ],
      sourcePerformance: [
        { source: "LinkedIn", volume: 70, quality: 20 },
        { source: "Indeed", volume: 45, quality: 10 },
        { source: "Referrals", volume: 15, quality: 80 },
        { source: "Careers Page", volume: 30, quality: 25 }
      ],
      hiringVelocity: [
        { month: "JAN", count: 12 },
        { month: "FEB", count: 18 },
        { month: "MAR", count: 15 },
        { month: "APR", count: 24 },
        { month: "MAY", count: 21 },
        { month: "JUN", count: 28 }
      ]
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
