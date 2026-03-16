import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bot,
  Ticket,
  MessageSquare,
  CheckCircle2,
  Clock,
  AlertCircle,
  BookOpen,
  Plus,
  ArrowRight,
  Wifi,
  Monitor,
  KeyRound,
  Printer,
} from "lucide-react";

const stats = [
  { label: "Open Tickets", value: "3", icon: Ticket, color: "text-status-pending", bg: "bg-status-pending/10" },
  { label: "Resolved Tickets", value: "12", icon: CheckCircle2, color: "text-status-open", bg: "bg-status-open/10" },
  { label: "AI Conversations", value: "8", icon: MessageSquare, color: "text-primary", bg: "bg-primary/10" },
];

const recentActivity = [
  {
    id: "TKT-041",
    type: "ticket",
    title: "VPN connection dropping intermittently",
    status: "open",
    time: "2h ago",
    icon: Wifi,
  },
  {
    id: "AI-032",
    type: "ai",
    title: 'Asked AI: "How do I reset my email password?"',
    status: "resolved",
    time: "5h ago",
    icon: Bot,
  },
  {
    id: "TKT-039",
    type: "ticket",
    title: "Monitor display flickering",
    status: "in-progress",
    time: "1d ago",
    icon: Monitor,
  },
  {
    id: "REQ-014",
    type: "request",
    title: "Access request: Google Analytics",
    status: "pending",
    time: "2d ago",
    icon: KeyRound,
  },
  {
    id: "TKT-036",
    type: "ticket",
    title: "Printer not connecting to Wi-Fi",
    status: "resolved",
    time: "3d ago",
    icon: Printer,
  },
];

const statusMap: Record<string, { label: string; class: string }> = {
  open: { label: "Open", class: "bg-status-pending/15 text-status-pending border-status-pending/20" },
  "in-progress": { label: "In Progress", class: "bg-primary/15 text-primary border-primary/20" },
  resolved: { label: "Resolved", class: "bg-status-open/15 text-status-open border-status-open/20" },
  pending: { label: "Pending", class: "bg-muted-foreground/15 text-muted-foreground border-muted-foreground/20" },
};

export default function EmployeeHome() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Good morning, Alex 👋</h1>
          <p className="text-muted-foreground text-sm mt-1">Here's what's happening with your IT support today.</p>
        </div>
        <div className="text-xs text-muted-foreground bg-surface-2 border border-border rounded-lg px-3 py-1.5">
          <Clock className="w-3.5 h-3.5 inline mr-1" />
          Monday, Jan 15, 2024
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="card-elevated rounded-xl p-5 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl ${s.bg} flex items-center justify-center shrink-0`}>
              <s.icon className={`w-6 h-6 ${s.color}`} />
            </div>
            <div>
              <p className="font-heading text-3xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="font-heading text-lg font-semibold mb-3">Quick Actions</h2>
        <div className="grid grid-cols-3 gap-4">
          <Button
            className="h-16 gradient-primary text-primary-foreground font-semibold flex-col gap-1 rounded-xl"
            asChild
          >
            <Link to="/employee/ai-assistant">
              <Bot className="w-5 h-5" />
              <span className="text-xs">Ask AI</span>
            </Link>
          </Button>
          <Button
            variant="outline"
            className="h-16 border-border hover:bg-surface-2 flex-col gap-1 rounded-xl"
            asChild
          >
            <Link to="/employee/tickets">
              <Plus className="w-5 h-5 text-primary" />
              <span className="text-xs">Create Ticket</span>
            </Link>
          </Button>
          <Button
            variant="outline"
            className="h-16 border-border hover:bg-surface-2 flex-col gap-1 rounded-xl"
            asChild
          >
            <Link to="/employee/knowledge-base">
              <BookOpen className="w-5 h-5 text-accent" />
              <span className="text-xs">Knowledge Base</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-heading text-lg font-semibold">Recent Activity</h2>
          <Link to="/employee/tickets" className="text-xs text-primary hover:underline flex items-center gap-1">
            View all <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="card-elevated rounded-xl divide-y divide-border overflow-hidden">
          {recentActivity.map((item) => {
            const status = statusMap[item.status];
            return (
              <div key={item.id} className="flex items-center gap-4 px-5 py-4 hover:bg-surface-2/50 transition-colors">
                <div className="w-9 h-9 rounded-lg bg-surface-2 flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.id}</p>
                </div>
                <Badge className={`text-xs border ${status.class} shrink-0`}>{status.label}</Badge>
                <span className="text-xs text-muted-foreground shrink-0">{item.time}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI tip card */}
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
          <AlertCircle className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <p className="font-medium text-sm mb-1">Try the AI Assistant</p>
          <p className="text-xs text-muted-foreground">Ask anything — VPN issues, software installs, password resets. The AI resolves most issues instantly.</p>
        </div>
        <Button size="sm" className="gradient-primary text-primary-foreground shrink-0" asChild>
          <Link to="/employee/ai-assistant">Try now <ArrowRight className="w-3 h-3 ml-1" /></Link>
        </Button>
      </div>
    </div>
  );
}
