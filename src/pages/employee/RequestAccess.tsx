import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  KeyRound, CheckCircle2, Clock, Plus, X, ChevronDown,
  BarChart3, Layout, Figma, Globe, Database, Mail,
  Users, Shield, Monitor, Code,
} from "lucide-react";

type Request = {
  tool: string;
  reason: string;
  status: "pending" | "approved" | "rejected";
  date: string;
  category: string;
};

const toolOptions = [
  { name: "Google Analytics", icon: BarChart3, category: "Analytics" },
  { name: "Admin Dashboard", icon: Layout, category: "Internal" },
  { name: "Figma (Design)", icon: Figma, category: "Design" },
  { name: "GitHub Enterprise", icon: Code, category: "Engineering" },
  { name: "AWS Console", icon: Database, category: "Infrastructure" },
  { name: "Salesforce CRM", icon: Users, category: "Sales" },
  { name: "Jira Project Manager", icon: Monitor, category: "Project Mgmt" },
  { name: "Confluence Wiki", icon: Globe, category: "Documentation" },
  { name: "Tableau Reports", icon: BarChart3, category: "Analytics" },
  { name: "HubSpot Marketing", icon: Mail, category: "Marketing" },
  { name: "Slack Admin", icon: Users, category: "Communication" },
  { name: "Security Dashboard", icon: Shield, category: "Security" },
];

const statusConfig: Record<string, { label: string; badgeClass: string; dotColor: string }> = {
  pending: {
    label: "Pending Approval",
    badgeClass: "bg-status-pending/15 text-status-pending border-status-pending/20",
    dotColor: "bg-status-pending",
  },
  approved: {
    label: "Approved",
    badgeClass: "bg-status-open/15 text-status-open border-status-open/20",
    dotColor: "bg-status-open",
  },
  rejected: {
    label: "Rejected",
    badgeClass: "bg-status-critical/15 text-status-critical border-status-critical/20",
    dotColor: "bg-status-critical",
  },
};

const initialRequests: Request[] = [
  {
    tool: "Google Analytics",
    reason: "Need to track marketing campaign performance for Q1",
    status: "pending",
    date: "Jan 14",
    category: "Analytics",
  },
  {
    tool: "Figma (Design)",
    reason: "UI mockup collaboration with design team on Project Aurora",
    status: "approved",
    date: "Jan 10",
    category: "Design",
  },
  {
    tool: "GitHub Enterprise",
    reason: "Access company engineering repositories for code reviews",
    status: "approved",
    date: "Dec 28",
    category: "Engineering",
  },
  {
    tool: "Tableau Reports",
    reason: "Monthly analytics reporting for the operations team",
    status: "rejected",
    date: "Dec 15",
    category: "Analytics",
  },
];

export default function RequestAccess() {
  const [tool, setTool] = useState("");
  const [reason, setReason] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [requests, setRequests] = useState<Request[]>(initialRequests);
  const [toolOpen, setToolOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");

  const selectedToolObj = toolOptions.find((t) => t.name === tool);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tool || !reason.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const newReq: Request = {
        tool,
        reason,
        status: "pending",
        date: "Today",
        category: selectedToolObj?.category ?? "Other",
      };
      setRequests([newReq, ...requests]);
      setTool("");
      setReason("");
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
    }, 1000);
  };

  const filteredRequests = requests.filter(
    (r) => filterStatus === "all" || r.status === filterStatus
  );

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div>
        <h1 className="font-heading text-2xl font-bold">Request Access</h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Request access to company tools and systems
        </p>
      </div>

      {submitted && (
        <div className="rounded-xl border border-status-open/30 bg-status-open/8 p-4 flex items-center gap-3 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-status-open shrink-0" />
          <div>
            <p className="text-sm font-semibold">Request submitted!</p>
            <p className="text-xs text-muted-foreground">Your manager will be notified for approval. Usually approved within 24 hours.</p>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-5 gap-6">
        {/* New Request Form */}
        <div className="lg:col-span-2">
          <div className="card-elevated rounded-xl p-5">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Plus className="w-4 h-4 text-primary" />
              </div>
              <h2 className="font-heading text-base font-semibold">New Request</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Tool selector */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Select Tool / System
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setToolOpen(!toolOpen)}
                    className="w-full h-10 px-3.5 rounded-lg bg-surface-2 border border-border text-sm text-left flex items-center justify-between hover:border-primary/40 focus:border-primary focus:outline-none transition-colors"
                  >
                    {selectedToolObj ? (
                      <div className="flex items-center gap-2">
                        <selectedToolObj.icon className="w-4 h-4 text-primary" />
                        <span>{selectedToolObj.name}</span>
                      </div>
                    ) : (
                      <span className="text-muted-foreground">Select a tool...</span>
                    )}
                    <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${toolOpen ? "rotate-180" : ""}`} />
                  </button>
                  {toolOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1 card-elevated rounded-xl overflow-hidden shadow-2xl z-10 max-h-56 overflow-y-auto">
                      {toolOptions.map((t) => (
                        <button
                          key={t.name}
                          type="button"
                          onClick={() => { setTool(t.name); setToolOpen(false); }}
                          className={`w-full px-3.5 py-2.5 text-sm text-left flex items-center gap-2.5 hover:bg-surface-2/70 transition-colors ${tool === t.name ? "bg-primary/8 text-primary" : ""}`}
                        >
                          <t.icon className="w-4 h-4 text-muted-foreground shrink-0" />
                          <span className="flex-1">{t.name}</span>
                          <span className="text-[10px] text-muted-foreground">{t.category}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Reason */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Reason for Request
                </label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  required
                  rows={4}
                  placeholder="Explain why you need access to this tool and how you'll use it..."
                  className="w-full rounded-lg bg-surface-2 border border-border text-sm p-3.5 placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={!tool || !reason.trim() || loading}
                className="w-full gradient-primary text-primary-foreground font-semibold h-10"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Submitting…
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <KeyRound className="w-3.5 h-3.5" />
                    Submit Request
                  </span>
                )}
              </Button>
            </form>
          </div>
        </div>

        {/* Requests list */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-semibold">My Requests</h2>
            <div className="flex items-center gap-1.5">
              {(["all", "pending", "approved", "rejected"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setFilterStatus(s)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all border ${
                    filterStatus === s
                      ? "bg-primary text-primary-foreground border-transparent"
                      : "border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
                  }`}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="card-elevated rounded-xl overflow-hidden divide-y divide-border">
            {filteredRequests.map((r, i) => {
              const cfg = statusConfig[r.status];
              const toolObj = toolOptions.find((t) => t.name === r.tool);
              const Icon = toolObj?.icon ?? KeyRound;
              return (
                <div key={i} className="p-4 hover:bg-surface-2/30 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-primary/8 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <p className="font-semibold text-sm">{r.tool}</p>
                        <Badge className={`text-[10px] border shrink-0 ${cfg.badgeClass}`}>
                          {cfg.label}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{r.reason}</p>
                      <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {r.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <span className={`w-1.5 h-1.5 rounded-full ${cfg.dotColor}`} />
                          {r.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            {filteredRequests.length === 0 && (
              <div className="text-center py-10">
                <KeyRound className="w-8 h-8 text-muted-foreground mx-auto mb-2 opacity-40" />
                <p className="text-sm text-muted-foreground">No requests found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
