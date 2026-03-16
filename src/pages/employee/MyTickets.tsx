import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Ticket, Search, Plus, ChevronRight, X,
  MessageSquare, User, Bot, Clock, Wifi,
  Monitor, HardDrive, Mail, Printer, Filter,
} from "lucide-react";

type TicketItem = {
  id: string;
  issue: string;
  status: "open" | "in-progress" | "resolved" | "pending";
  priority: "critical" | "high" | "medium" | "low";
  agent: string;
  agentInitials: string;
  created: string;
  updated: string;
  category: string;
  categoryIcon: React.ElementType;
  thread: Array<{ role: "user" | "agent" | "ai"; name: string; text: string; time: string }>;
};

const tickets: TicketItem[] = [
  {
    id: "TKT-041",
    issue: "VPN connection dropping intermittently",
    status: "open",
    priority: "high",
    agent: "Sarah Chen",
    agentInitials: "SC",
    created: "Jan 15, 2024",
    updated: "2h ago",
    category: "Network",
    categoryIcon: Wifi,
    thread: [
      { role: "user", name: "Alex Johnson", text: "My VPN keeps disconnecting every 20 minutes. It's very disruptive during calls.", time: "10:30 AM" },
      { role: "ai", name: "AI Assistant", text: "I've logged this issue and notified your IT team. In the meantime, try reconnecting via GlobalProtect or check that UDP port 4501 is not blocked.", time: "10:31 AM" },
      { role: "agent", name: "Sarah Chen", text: "Hi Alex, I can see your VPN logs. There's a timeout setting that needs updating. I'll push a config update to your device — this should be fixed within 30 minutes.", time: "11:05 AM" },
      { role: "user", name: "Alex Johnson", text: "Thanks Sarah, still seeing the issue though. It disconnected again just now.", time: "11:40 AM" },
      { role: "agent", name: "Sarah Chen", text: "I've escalated to the network team. They'll investigate the gateway issue. I'll update you by EOD.", time: "11:45 AM" },
    ],
  },
  {
    id: "TKT-039",
    issue: "Secondary monitor display flickering",
    status: "in-progress",
    priority: "medium",
    agent: "James Park",
    agentInitials: "JP",
    created: "Jan 14, 2024",
    updated: "1d ago",
    category: "Hardware",
    categoryIcon: Monitor,
    thread: [
      { role: "user", name: "Alex Johnson", text: "My secondary monitor has been flickering since this morning. Makes it hard to work.", time: "9:00 AM" },
      { role: "agent", name: "James Park", text: "Hi Alex, could you try replacing the display cable first? We have spare cables in the IT room on Floor 2.", time: "9:45 AM" },
      { role: "user", name: "Alex Johnson", text: "Tried a different cable — same issue. Still flickering.", time: "10:15 AM" },
      { role: "agent", name: "James Park", text: "Thanks for checking. This might be a GPU driver issue. I'll remote in to your machine at 2 PM today to run a diagnostics check.", time: "10:20 AM" },
    ],
  },
  {
    id: "TKT-035",
    issue: "Cannot access shared drive — permission denied",
    status: "resolved",
    priority: "high",
    agent: "Lisa Wang",
    agentInitials: "LW",
    created: "Jan 12, 2024",
    updated: "3d ago",
    category: "Access",
    categoryIcon: HardDrive,
    thread: [
      { role: "user", name: "Alex Johnson", text: "Getting 'Access Denied' on the Marketing shared drive. I need this urgently for a presentation.", time: "2:00 PM" },
      { role: "ai", name: "AI Assistant", text: "This is likely a permissions issue. I've escalated this as high priority to the IT team.", time: "2:01 PM" },
      { role: "agent", name: "Lisa Wang", text: "Hi Alex, I've checked your permissions. Your account wasn't added to the Marketing group. I've updated it now — please try again.", time: "2:25 PM" },
      { role: "user", name: "Alex Johnson", text: "Works perfectly now! Thank you so much.", time: "2:27 PM" },
    ],
  },
  {
    id: "TKT-031",
    issue: "Laptop overheating during video calls",
    status: "resolved",
    priority: "medium",
    agent: "Mike Torres",
    agentInitials: "MT",
    created: "Jan 9, 2024",
    updated: "6d ago",
    category: "Hardware",
    categoryIcon: Monitor,
    thread: [
      { role: "user", name: "Alex Johnson", text: "My laptop gets extremely hot during Zoom calls and fans spin very loudly.", time: "11:00 AM" },
      { role: "agent", name: "Mike Torres", text: "This is likely a thermal paste issue on older units. Can you bring it to IT on Floor 2? Estimated fix time is 45 minutes.", time: "11:30 AM" },
      { role: "user", name: "Alex Johnson", text: "Dropped it off. How long will this take?", time: "2:00 PM" },
      { role: "agent", name: "Mike Torres", text: "Done! Picked it up, cleared the vents, reapplied thermal paste, and updated the power settings. Should run much cooler now.", time: "3:15 PM" },
    ],
  },
  {
    id: "TKT-028",
    issue: "Outlook stopped syncing emails",
    status: "resolved",
    priority: "low",
    agent: "Sarah Chen",
    agentInitials: "SC",
    created: "Jan 7, 2024",
    updated: "8d ago",
    category: "Software",
    categoryIcon: Mail,
    thread: [
      { role: "user", name: "Alex Johnson", text: "Outlook stopped syncing about 2 hours ago. No new emails are showing up.", time: "4:00 PM" },
      { role: "ai", name: "AI Assistant", text: "Try signing out of Outlook and signing back in. Go to File → Account Settings → Re-authenticate.", time: "4:01 PM" },
      { role: "user", name: "Alex Johnson", text: "Re-signing fixed it! Thanks AI!", time: "4:12 PM" },
    ],
  },
];

const statusConfig: Record<string, { label: string; dotColor: string; badgeClass: string }> = {
  open: { label: "Open", dotColor: "bg-status-pending", badgeClass: "bg-status-pending/15 text-status-pending border-status-pending/20" },
  "in-progress": { label: "In Progress", dotColor: "bg-primary", badgeClass: "bg-primary/15 text-primary border-primary/20" },
  resolved: { label: "Resolved", dotColor: "bg-status-open", badgeClass: "bg-status-open/15 text-status-open border-status-open/20" },
  pending: { label: "Pending", dotColor: "bg-muted-foreground", badgeClass: "bg-muted/50 text-muted-foreground border-border" },
};

const priorityConfig: Record<string, { label: string; badgeClass: string }> = {
  critical: { label: "Critical", badgeClass: "bg-status-critical/15 text-status-critical border-status-critical/20" },
  high: { label: "High", badgeClass: "bg-status-pending/15 text-status-pending border-status-pending/20" },
  medium: { label: "Medium", badgeClass: "bg-primary/15 text-primary border-primary/20" },
  low: { label: "Low", badgeClass: "bg-muted/50 text-muted-foreground border-border" },
};

export default function MyTickets() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selected, setSelected] = useState<TicketItem | null>(null);
  const [reply, setReply] = useState("");
  const [showNewTicket, setShowNewTicket] = useState(false);

  const filtered = tickets.filter((t) => {
    const matchSearch =
      t.issue.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || t.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const statusCounts = {
    all: tickets.length,
    open: tickets.filter((t) => t.status === "open").length,
    "in-progress": tickets.filter((t) => t.status === "in-progress").length,
    resolved: tickets.filter((t) => t.status === "resolved").length,
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">My Tickets</h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {tickets.length} total · {statusCounts.open} open
          </p>
        </div>
        <Button
          onClick={() => setShowNewTicket(true)}
          className="gradient-primary text-primary-foreground font-semibold h-9 text-sm"
        >
          <Plus className="w-3.5 h-3.5 mr-1.5" /> New Ticket
        </Button>
      </div>

      {/* Filters bar */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-48 max-w-xs">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search tickets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 pl-9 pr-4 rounded-lg bg-surface-2 border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        <div className="flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5 text-muted-foreground" />
          {(["all", "open", "in-progress", "resolved"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                filterStatus === s
                  ? "bg-primary text-primary-foreground border-transparent"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
            >
              {s === "all" ? "All" : s === "in-progress" ? "In Progress" : s.charAt(0).toUpperCase() + s.slice(1)}
              <span className="ml-1 opacity-60">({statusCounts[s] ?? 0})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card-elevated rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-2/40">
              {["Ticket ID", "Issue", "Category", "Priority", "Status", "Engineer", "Updated", ""].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((t) => {
              const status = statusConfig[t.status];
              const priority = priorityConfig[t.priority];
              return (
                <tr
                  key={t.id}
                  className="hover:bg-surface-2/30 transition-colors cursor-pointer"
                  onClick={() => setSelected(t)}
                >
                  <td className="px-4 py-4">
                    <span className="font-mono text-xs font-medium text-muted-foreground">
                      {t.id}
                    </span>
                  </td>
                  <td className="px-4 py-4 max-w-[220px]">
                    <p className="font-medium text-sm truncate">{t.issue}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{t.created}</p>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1.5">
                      <t.categoryIcon className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{t.category}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <Badge className={`text-xs border ${priority.badgeClass}`}>
                      {priority.label}
                    </Badge>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${status.dotColor}`} />
                      <span className="text-xs">{status.label}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center text-[10px] font-bold text-primary shrink-0">
                        {t.agentInitials}
                      </div>
                      <span className="text-xs truncate max-w-[80px]">{t.agent}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-xs text-muted-foreground">{t.updated}</span>
                  </td>
                  <td className="px-4 py-4">
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <Ticket className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-50" />
            <p className="text-sm font-medium text-muted-foreground">No tickets found</p>
          </div>
        )}
      </div>

      {/* Ticket Detail Drawer */}
      {selected && (
        <div className="fixed inset-0 bg-background/70 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-[520px] bg-card border-l border-border flex flex-col shadow-2xl animate-slide-in-right">
            {/* Drawer header */}
            <div className="px-5 py-4 border-b border-border">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1.5">
                    <span className="font-mono text-xs text-muted-foreground">{selected.id}</span>
                    <Badge className={`text-xs border ${statusConfig[selected.status].badgeClass}`}>
                      {statusConfig[selected.status].label}
                    </Badge>
                    <Badge className={`text-xs border ${priorityConfig[selected.priority].badgeClass}`}>
                      {priorityConfig[selected.priority].label} Priority
                    </Badge>
                  </div>
                  <h2 className="font-heading font-semibold text-base leading-snug">
                    {selected.issue}
                  </h2>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="text-muted-foreground hover:text-foreground transition-colors shrink-0 w-7 h-7 rounded-lg hover:bg-surface-2 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-5 mt-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  <span className="text-foreground font-medium">{selected.agent}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {selected.created}
                </span>
                <span className="flex items-center gap-1.5">
                  <selected.categoryIcon className="w-3.5 h-3.5" />
                  {selected.category}
                </span>
              </div>
            </div>

            {/* Thread */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {selected.thread.map((msg, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                      msg.role === "ai"
                        ? "gradient-primary text-primary-foreground"
                        : msg.role === "agent"
                        ? "bg-accent/20 text-accent"
                        : "bg-surface-3 text-muted-foreground"
                    }`}
                  >
                    {msg.role === "ai" ? (
                      <Bot className="w-4 h-4 text-primary-foreground" />
                    ) : (
                      msg.name.split(" ").map((n) => n[0]).join("")
                    )}
                  </div>
                  <div
                    className={`max-w-[80%] flex flex-col gap-1 ${
                      msg.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <span className="text-[10px] text-muted-foreground px-1">
                      {msg.name} · {msg.time}
                    </span>
                    <div
                      className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "gradient-primary text-primary-foreground rounded-tr-sm"
                          : "bg-surface-2 border border-border"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Reply input */}
            {selected.status !== "resolved" ? (
              <div className="p-4 border-t border-border bg-surface-2/20">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    placeholder="Add a reply to this ticket..."
                    className="flex-1 h-10 px-3.5 rounded-xl bg-surface-2 border border-border text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                  <Button
                    size="sm"
                    className="h-10 px-4 gradient-primary text-primary-foreground"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="p-4 border-t border-border bg-status-open/5">
                <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-status-open" />
                  This ticket has been resolved. Reopen if the issue persists.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* New Ticket Modal */}
      {showNewTicket && (
        <div className="fixed inset-0 bg-background/70 backdrop-blur-sm z-50 flex items-center justify-center px-4">
          <div className="card-elevated rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-heading text-lg font-bold">Create Support Ticket</h2>
              <button
                onClick={() => setShowNewTicket(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Issue Title</label>
                <input
                  placeholder="Brief description of the problem"
                  className="w-full h-10 px-3.5 rounded-lg bg-surface-2 border border-border text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Category</label>
                <select className="w-full h-10 rounded-lg bg-surface-2 border border-border text-sm px-3.5 text-foreground focus:outline-none focus:border-primary transition-colors">
                  <option value="">Select category...</option>
                  <option>Network / VPN</option>
                  <option>Hardware</option>
                  <option>Software</option>
                  <option>Access & Permissions</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Priority</label>
                <select className="w-full h-10 rounded-lg bg-surface-2 border border-border text-sm px-3.5 text-foreground focus:outline-none focus:border-primary transition-colors">
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Details</label>
                <textarea
                  rows={3}
                  placeholder="Describe the issue in detail..."
                  className="w-full rounded-lg bg-surface-2 border border-border text-sm p-3.5 placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>
              <div className="flex gap-3 pt-1">
                <Button
                  variant="outline"
                  onClick={() => setShowNewTicket(false)}
                  className="flex-1 border-border"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => setShowNewTicket(false)}
                  className="flex-1 gradient-primary text-primary-foreground font-semibold"
                >
                  Submit Ticket
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
