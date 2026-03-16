import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Ticket,
  Search,
  Plus,
  ChevronRight,
  X,
  MessageSquare,
  User,
  Bot,
  Clock,
} from "lucide-react";

type TicketItem = {
  id: string;
  issue: string;
  status: "open" | "in-progress" | "resolved" | "pending";
  priority: "critical" | "high" | "medium" | "low";
  agent: string;
  created: string;
  category: string;
  thread: Array<{ role: "user" | "agent" | "ai"; text: string; time: string }>;
};

const tickets: TicketItem[] = [
  {
    id: "TKT-041",
    issue: "VPN connection dropping intermittently",
    status: "open",
    priority: "high",
    agent: "Sarah Chen",
    created: "Jan 15, 2024",
    category: "Network",
    thread: [
      { role: "user", text: "My VPN keeps disconnecting every 20 minutes or so. Very disruptive.", time: "10:30 AM" },
      { role: "ai", text: "I've logged this issue. A technician will review your VPN logs. Try reconnecting via GlobalProtect.", time: "10:31 AM" },
      { role: "agent", text: "Hi Alex, I can see your VPN logs. There seems to be a timeout setting issue. I'll push a config update to your device.", time: "11:05 AM" },
    ],
  },
  {
    id: "TKT-039",
    issue: "Monitor display flickering on secondary screen",
    status: "in-progress",
    priority: "medium",
    agent: "James Park",
    created: "Jan 14, 2024",
    category: "Hardware",
    thread: [
      { role: "user", text: "My secondary monitor has been flickering since this morning. Can barely work.", time: "9:00 AM" },
      { role: "agent", text: "Could you try replacing the display cable first? If that doesn't help, we'll escalate to hardware replacement.", time: "9:45 AM" },
    ],
  },
  {
    id: "TKT-035",
    issue: "Cannot access shared drive — permission denied",
    status: "resolved",
    priority: "high",
    agent: "Lisa Wang",
    created: "Jan 12, 2024",
    category: "Access",
    thread: [
      { role: "user", text: "Getting 'Access Denied' when trying to open the marketing shared drive.", time: "2:00 PM" },
      { role: "agent", text: "Your permissions have been updated. You should now have read/write access to the marketing drive.", time: "2:30 PM" },
      { role: "user", text: "Works perfectly now, thank you!", time: "2:32 PM" },
    ],
  },
  {
    id: "TKT-031",
    issue: "Laptop overheating during video calls",
    status: "resolved",
    priority: "medium",
    agent: "Mike Torres",
    created: "Jan 9, 2024",
    category: "Hardware",
    thread: [
      { role: "user", text: "Laptop gets very hot and fans spin loudly during Zoom calls.", time: "11:00 AM" },
      { role: "agent", text: "We've updated your laptop's power management settings and cleared thermal paste. Should be resolved now.", time: "3:00 PM" },
    ],
  },
  {
    id: "TKT-028",
    issue: "Outlook not syncing new emails",
    status: "resolved",
    priority: "low",
    agent: "Sarah Chen",
    created: "Jan 7, 2024",
    category: "Software",
    thread: [
      { role: "user", text: "Outlook stopped syncing about 2 hours ago. No new emails showing.", time: "4:00 PM" },
      { role: "ai", text: "Try signing out of Outlook and signing back in, or go to File > Account Settings to re-authenticate.", time: "4:01 PM" },
      { role: "user", text: "Re-signing in fixed it!", time: "4:15 PM" },
    ],
  },
];

const statusMap: Record<string, { label: string; class: string }> = {
  open: { label: "Open", class: "bg-status-pending/15 text-status-pending border-status-pending/20" },
  "in-progress": { label: "In Progress", class: "bg-primary/15 text-primary border-primary/20" },
  resolved: { label: "Resolved", class: "bg-status-open/15 text-status-open border-status-open/20" },
  pending: { label: "Pending", class: "bg-muted-foreground/15 text-muted-foreground border-muted-foreground/20" },
};

const priorityMap: Record<string, { label: string; class: string }> = {
  critical: { label: "Critical", class: "bg-status-critical/15 text-status-critical border-status-critical/20" },
  high: { label: "High", class: "bg-status-pending/15 text-status-pending border-status-pending/20" },
  medium: { label: "Medium", class: "bg-primary/15 text-primary border-primary/20" },
  low: { label: "Low", class: "bg-muted-foreground/15 text-muted-foreground border-muted-foreground/20" },
};

export default function MyTickets() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<TicketItem | null>(null);
  const [reply, setReply] = useState("");

  const filtered = tickets.filter(
    (t) =>
      t.issue.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">My Tickets</h1>
          <p className="text-muted-foreground text-sm mt-1">Track and manage your support requests</p>
        </div>
        <Button className="gradient-primary text-primary-foreground font-semibold">
          <Plus className="w-4 h-4 mr-2" /> New Ticket
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search tickets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-10 pl-9 pr-4 rounded-lg bg-surface-2 border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
        />
      </div>

      {/* Tickets table */}
      <div className="card-elevated rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-2/50">
              <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Ticket</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Issue</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Status</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Priority</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Agent</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((t) => (
              <tr
                key={t.id}
                className="hover:bg-surface-2/30 transition-colors cursor-pointer"
                onClick={() => setSelected(t)}
              >
                <td className="px-5 py-4">
                  <span className="font-mono text-xs text-muted-foreground">{t.id}</span>
                </td>
                <td className="px-4 py-4">
                  <p className="font-medium truncate max-w-xs">{t.issue}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{t.category}</p>
                </td>
                <td className="px-4 py-4">
                  <Badge className={`text-xs border ${statusMap[t.status].class}`}>
                    {statusMap[t.status].label}
                  </Badge>
                </td>
                <td className="px-4 py-4">
                  <Badge className={`text-xs border ${priorityMap[t.priority].class}`}>
                    {priorityMap[t.priority].label}
                  </Badge>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                      <User className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm">{t.agent}</span>
                  </div>
                </td>
                <td className="px-4 py-4 text-right">
                  <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Ticket detail panel */}
      {selected && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-xl bg-card border-l border-border flex flex-col shadow-2xl">
            {/* Header */}
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-muted-foreground">{selected.id}</span>
                  <Badge className={`text-xs border ${statusMap[selected.status].class}`}>
                    {statusMap[selected.status].label}
                  </Badge>
                  <Badge className={`text-xs border ${priorityMap[selected.priority].class}`}>
                    {priorityMap[selected.priority].label}
                  </Badge>
                </div>
                <h2 className="font-heading font-semibold mt-1 text-base">{selected.issue}</h2>
              </div>
              <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Ticket meta */}
            <div className="px-6 py-3 border-b border-border bg-surface-2/30 flex items-center gap-6 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> Assigned to: <span className="text-foreground">{selected.agent}</span></span>
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {selected.created}</span>
              <span className="flex items-center gap-1.5"><Ticket className="w-3.5 h-3.5" /> {selected.category}</span>
            </div>

            {/* Thread */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {selected.thread.map((msg, i) => (
                <div key={i} className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${msg.role === "ai" ? "gradient-primary" : msg.role === "agent" ? "bg-accent/20" : "bg-surface-3"}`}>
                    {msg.role === "ai" ? <Bot className="w-4 h-4 text-primary-foreground" /> :
                     msg.role === "agent" ? <User className="w-4 h-4 text-accent" /> :
                     <User className="w-4 h-4 text-muted-foreground" />}
                  </div>
                  <div className={`max-w-[78%] ${msg.role === "user" ? "items-end" : ""} flex flex-col gap-1`}>
                    <span className="text-xs text-muted-foreground px-1">
                      {msg.role === "ai" ? "AI Assistant" : msg.role === "agent" ? selected.agent : "You"} · {msg.time}
                    </span>
                    <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${msg.role === "user" ? "gradient-primary text-primary-foreground" : "bg-surface-2 border border-border"}`}>
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Reply */}
            {selected.status !== "resolved" && (
              <div className="p-4 border-t border-border">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    placeholder="Add a reply..."
                    className="flex-1 h-10 px-4 rounded-xl bg-surface-2 border border-border text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                  <Button size="sm" className="gradient-primary text-primary-foreground h-10 px-4">
                    <MessageSquare className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
