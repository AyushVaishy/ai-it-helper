import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { KeyRound, CheckCircle2, Clock, Search, Plus, X } from "lucide-react";

const tools = [
  "Google Analytics", "Admin Dashboard", "Figma (Design)", "GitHub", "AWS Console",
  "Salesforce CRM", "Jira Project Manager", "Confluence Wiki", "Tableau Reports", "Slack Admin",
];

const existing = [
  { tool: "Google Analytics", reason: "Need to track campaign performance", status: "pending", date: "Jan 14" },
  { tool: "Figma (Design)", reason: "UI mockup collaboration with design team", status: "approved", date: "Jan 10" },
  { tool: "GitHub", reason: "Access company engineering repositories", status: "approved", date: "Dec 28" },
];

const statusMap: Record<string, { label: string; class: string }> = {
  pending: { label: "Pending", class: "bg-status-pending/15 text-status-pending border-status-pending/20" },
  approved: { label: "Approved", class: "bg-status-open/15 text-status-open border-status-open/20" },
  rejected: { label: "Rejected", class: "bg-status-critical/15 text-status-critical border-status-critical/20" },
};

export default function RequestAccess() {
  const [tool, setTool] = useState("");
  const [reason, setReason] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [requests, setRequests] = useState(existing);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tool || !reason) return;
    setRequests([{ tool, reason, status: "pending", date: "Today" }, ...requests]);
    setSubmitted(true);
    setTool(""); setReason("");
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <div>
        <h1 className="font-heading text-2xl font-bold">Request Access</h1>
        <p className="text-muted-foreground text-sm mt-1">Request access to company tools and systems</p>
      </div>

      {submitted && (
        <div className="rounded-xl border border-status-open/30 bg-status-open/10 p-4 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-status-open shrink-0" />
          <p className="text-sm font-medium">Request submitted! Your manager will be notified for approval.</p>
        </div>
      )}

      <div className="card-elevated rounded-xl p-6">
        <h2 className="font-heading text-lg font-semibold mb-5">New Access Request</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Tool / System</label>
            <select
              value={tool}
              onChange={(e) => setTool(e.target.value)}
              required
              className="w-full h-11 rounded-lg bg-surface-2 border border-border text-foreground text-sm px-3 focus:border-primary focus:outline-none"
            >
              <option value="" disabled>Select a tool...</option>
              {tools.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Reason for Request</label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
              rows={3}
              placeholder="Explain why you need access to this tool..."
              className="w-full rounded-lg bg-surface-2 border border-border text-sm p-3 placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
            />
          </div>
          <Button type="submit" className="gradient-primary text-primary-foreground font-semibold">
            <Plus className="w-4 h-4 mr-2" /> Submit Request
          </Button>
        </form>
      </div>

      <div className="card-elevated rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h2 className="font-heading text-base font-semibold">My Requests</h2>
        </div>
        <div className="divide-y divide-border">
          {requests.map((r, i) => (
            <div key={i} className="flex items-center gap-4 px-6 py-4">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <KeyRound className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm">{r.tool}</p>
                <p className="text-xs text-muted-foreground truncate">{r.reason}</p>
              </div>
              <Badge className={`text-xs border ${statusMap[r.status].class} shrink-0`}>{statusMap[r.status].label}</Badge>
              <span className="text-xs text-muted-foreground shrink-0 flex items-center gap-1">
                <Clock className="w-3 h-3" />{r.date}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
