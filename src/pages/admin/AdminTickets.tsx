import { Ticket, Clock, CheckCircle2, AlertCircle, Search, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const tickets = [
  { id: "TKT-201", title: "VPN connection dropping intermittently", user: "John Smith", dept: "Engineering", priority: "High", status: "Open", time: "2m ago", statusCls: "bg-status-critical/15 text-status-critical border-status-critical/20" },
  { id: "TKT-200", title: "Cannot install Adobe Suite on M1 Mac", user: "Lisa Chen", dept: "Design", priority: "Medium", status: "In Progress", time: "18m ago", statusCls: "bg-primary/15 text-primary border-primary/20" },
  { id: "TKT-199", title: "Email not syncing on mobile device", user: "Mark Torres", dept: "Sales", priority: "Low", status: "Open", time: "45m ago", statusCls: "bg-status-pending/15 text-status-pending border-status-pending/20" },
  { id: "TKT-198", title: "SLA escalation: Shared drive access denied", user: "Priya Sharma", dept: "HR", priority: "Critical", status: "Escalated", time: "1h ago", statusCls: "bg-status-critical/15 text-status-critical border-status-critical/20" },
  { id: "TKT-197", title: "Monitor flickering after Windows update", user: "Tom Blake", dept: "Finance", priority: "Medium", status: "Resolved", time: "3h ago", statusCls: "bg-status-open/15 text-status-open border-status-open/20" },
  { id: "TKT-196", title: "Printer offline on Floor 3", user: "Amy Davis", dept: "Operations", priority: "Low", status: "Resolved", time: "5h ago", statusCls: "bg-status-open/15 text-status-open border-status-open/20" },
  { id: "TKT-195", title: "Slack notifications not working", user: "Chris Lane", dept: "Marketing", priority: "Low", status: "Resolved", time: "1d ago", statusCls: "bg-status-open/15 text-status-open border-status-open/20" },
];

const priorityBadge: Record<string, string> = {
  Critical: "bg-status-critical/15 text-status-critical border-status-critical/20",
  High: "bg-status-pending/15 text-status-pending border-status-pending/20",
  Medium: "bg-primary/15 text-primary border-primary/20",
  Low: "bg-muted/60 text-muted-foreground border-border",
};

export default function AdminTickets() {
  return (
    <div className="space-y-5 max-w-6xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">All Tickets</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage and track all support requests.</p>
        </div>
        <button className="flex items-center gap-2 h-9 px-4 rounded-lg gradient-primary text-white text-sm font-semibold">
          <Ticket className="w-4 h-4" /> New Ticket
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Open", value: "23", icon: AlertCircle, color: "text-status-pending" },
          { label: "In Progress", value: "11", icon: Clock, color: "text-primary" },
          { label: "Resolved", value: "142", icon: CheckCircle2, color: "text-status-open" },
          { label: "Escalated", value: "3", icon: AlertCircle, color: "text-status-critical" },
        ].map((s) => (
          <div key={s.label} className="card-elevated rounded-xl p-4 border border-border">
            <s.icon className={`w-5 h-5 ${s.color} mb-2`} />
            <p className={`font-heading text-2xl font-bold stat-number ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="card-elevated rounded-xl border border-border overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
          <div className="relative flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input placeholder="Search tickets..." className="w-full h-8 pl-8 pr-3 rounded-lg bg-muted border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
          </div>
          <button className="flex items-center gap-1.5 h-8 px-3 rounded-lg bg-muted border border-border text-xs text-muted-foreground hover:text-foreground">
            <Filter className="w-3.5 h-3.5" /> Filter
          </button>
        </div>
        <div className="divide-y divide-border">
          {tickets.map((t) => (
            <div key={t.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-muted/30 transition-colors">
              <span className="text-xs text-muted-foreground font-mono w-16 shrink-0">{t.id}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{t.title}</p>
                <p className="text-xs text-muted-foreground">{t.user} · {t.dept}</p>
              </div>
              <Badge className={`text-[10px] border shrink-0 ${priorityBadge[t.priority]}`}>{t.priority}</Badge>
              <Badge className={`text-[10px] border shrink-0 ${t.statusCls}`}>{t.status}</Badge>
              <span className="text-xs text-muted-foreground shrink-0 w-14 text-right">{t.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
