import { Plug, CheckCircle2, AlertCircle, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const integrations = [
  {
    name: "Google Workspace",
    desc: "Gmail, Drive, Calendar, Meet integration",
    status: "Connected",
    icon: "G",
    iconBg: "bg-blue-500/10 border-blue-500/20 text-blue-400",
    users: 348,
    lastSync: "2 min ago",
  },
  {
    name: "Slack",
    desc: "Team messaging & notification integration",
    status: "Not Connected",
    icon: "S",
    iconBg: "bg-muted border-border text-muted-foreground",
    users: 0,
    lastSync: "Never",
  },
  {
    name: "Email System",
    desc: "SMTP · 3 inboxes · support@techflow.com",
    status: "Active",
    icon: "✉",
    iconBg: "bg-status-open/10 border-status-open/20 text-status-open",
    users: 348,
    lastSync: "Live",
  },
  {
    name: "Microsoft 365",
    desc: "Word, Excel, Teams, Outlook integration",
    status: "Not Connected",
    icon: "M",
    iconBg: "bg-muted border-border text-muted-foreground",
    users: 0,
    lastSync: "Never",
  },
  {
    name: "Jira",
    desc: "Issue & project tracking integration",
    status: "Active",
    icon: "J",
    iconBg: "bg-primary/10 border-primary/20 text-primary",
    users: 92,
    lastSync: "15 min ago",
  },
  {
    name: "GitHub",
    desc: "Repository & PR notification integration",
    status: "Active",
    icon: "GH",
    iconBg: "bg-purple-500/10 border-purple-500/20 text-purple-400",
    users: 92,
    lastSync: "5 min ago",
  },
];

export default function AdminIntegrations() {
  return (
    <div className="space-y-5 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Integrations</h1>
          <p className="text-muted-foreground text-sm mt-1">Connect your enterprise tools and manage API connections.</p>
        </div>
        <button className="flex items-center gap-2 h-9 px-4 rounded-lg gradient-primary text-white text-sm font-semibold">
          <Plus className="w-4 h-4" /> Add Integration
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Connected", value: "4", color: "text-status-open" },
          { label: "Not Connected", value: "2", color: "text-muted-foreground" },
          { label: "API Health", value: "100%", color: "text-primary" },
        ].map((s) => (
          <div key={s.label} className="card-elevated rounded-xl p-4 border border-border">
            <p className={`font-heading text-2xl font-bold stat-number ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {integrations.map((intg) => (
          <div key={intg.name} className="card-elevated rounded-xl border border-border p-5 hover:-translate-y-0.5 transition-all duration-200">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center font-bold text-sm ${intg.iconBg}`}>
                  {intg.icon}
                </div>
                <div>
                  <p className="font-semibold text-sm">{intg.name}</p>
                  <p className="text-xs text-muted-foreground">{intg.desc}</p>
                </div>
              </div>
              <Badge className={`text-[10px] border shrink-0 ${
                intg.status === "Not Connected"
                  ? "bg-muted/60 text-muted-foreground border-border"
                  : "bg-status-open/15 text-status-open border-status-open/20"
              }`}>
                {intg.status}
              </Badge>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
              <span>Last sync: {intg.lastSync}</span>
              {intg.status !== "Not Connected" ? (
                <button className="text-primary hover:underline">Manage</button>
              ) : (
                <button className="text-primary hover:underline">Connect →</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
