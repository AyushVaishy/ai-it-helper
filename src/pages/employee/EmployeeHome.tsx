import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bot, Ticket, MessageSquare, CheckCircle2, Clock,
  AlertCircle, BookOpen, Plus, ArrowRight, Wifi,
  Monitor, KeyRound, Printer, ChevronRight, TrendingUp,
} from "lucide-react";

const stats = [
  {
    label: "Open Tickets",
    value: "3",
    sub: "1 high priority",
    icon: Ticket,
    colorClass: "text-status-pending",
    bgClass: "bg-status-pending/10",
    borderClass: "border-status-pending/20",
  },
  {
    label: "Resolved Tickets",
    value: "12",
    sub: "This month",
    icon: CheckCircle2,
    colorClass: "text-status-open",
    bgClass: "bg-status-open/10",
    borderClass: "border-status-open/20",
  },
  {
    label: "AI Conversations",
    value: "8",
    sub: "Last 30 days",
    icon: MessageSquare,
    colorClass: "text-primary",
    bgClass: "bg-primary/10",
    borderClass: "border-primary/20",
  },
];

const recentActivity = [
  {
    id: "TKT-041",
    type: "ticket",
    title: "VPN connection dropping intermittently",
    status: "open",
    statusLabel: "Open",
    statusClass: "bg-status-pending/15 text-status-pending border-status-pending/20",
    time: "2h ago",
    icon: Wifi,
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-400",
  },
  {
    id: "AI-032",
    type: "ai",
    title: 'AI Chat: "How do I reset my email password?"',
    status: "resolved",
    statusLabel: "Resolved",
    statusClass: "bg-status-open/15 text-status-open border-status-open/20",
    time: "5h ago",
    icon: Bot,
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    id: "TKT-039",
    type: "ticket",
    title: "Secondary monitor display flickering",
    status: "in-progress",
    statusLabel: "In Progress",
    statusClass: "bg-primary/15 text-primary border-primary/20",
    time: "1d ago",
    icon: Monitor,
    iconBg: "bg-purple-500/10",
    iconColor: "text-purple-400",
  },
  {
    id: "REQ-014",
    type: "request",
    title: "Access request: Google Analytics",
    status: "pending",
    statusLabel: "Pending",
    statusClass: "bg-muted/50 text-muted-foreground border-border",
    time: "2d ago",
    icon: KeyRound,
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
  },
  {
    id: "TKT-036",
    type: "ticket",
    title: "Printer not connecting to office Wi-Fi",
    status: "resolved",
    statusLabel: "Resolved",
    statusClass: "bg-status-open/15 text-status-open border-status-open/20",
    time: "3d ago",
    icon: Printer,
    iconBg: "bg-status-open/10",
    iconColor: "text-status-open",
  },
];

export default function EmployeeHome() {
  return (
    <div className="space-y-6 max-w-5xl animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">
            Good morning, Alex 👋
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Here's your IT support overview for today.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-surface-2 border border-border rounded-lg px-3 py-2 shrink-0">
          <Clock className="w-3.5 h-3.5" />
          Mon, Jan 15 · 09:41 AM
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className={`card-elevated rounded-xl p-5 border ${s.borderClass} flex items-center gap-4 hover:-translate-y-0.5 transition-transform duration-200`}
          >
            <div className={`w-12 h-12 rounded-xl ${s.bgClass} flex items-center justify-center shrink-0`}>
              <s.icon className={`w-6 h-6 ${s.colorClass}`} />
            </div>
            <div>
              <p className={`font-heading text-3xl font-bold ${s.colorClass}`}>
                {s.value}
              </p>
              <p className="text-sm font-medium leading-none mt-0.5">{s.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="font-heading text-base font-semibold mb-3">
          Quick Actions
        </h2>
        <div className="grid grid-cols-3 gap-3">
          <Link
            to="/employee/ai-assistant"
            className="group card-elevated rounded-xl p-4 hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-200 flex flex-col items-center gap-2 text-center"
          >
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
              <Bot className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-sm font-medium">Ask AI</span>
            <span className="text-xs text-muted-foreground">Instant answers</span>
          </Link>
          <Link
            to="/employee/tickets"
            className="group card-elevated rounded-xl p-4 hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-200 flex flex-col items-center gap-2 text-center"
          >
            <div className="w-10 h-10 rounded-xl bg-status-pending/10 border border-status-pending/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Plus className="w-5 h-5 text-status-pending" />
            </div>
            <span className="text-sm font-medium">New Ticket</span>
            <span className="text-xs text-muted-foreground">Create request</span>
          </Link>
          <Link
            to="/employee/knowledge-base"
            className="group card-elevated rounded-xl p-4 hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-200 flex flex-col items-center gap-2 text-center"
          >
            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <BookOpen className="w-5 h-5 text-accent" />
            </div>
            <span className="text-sm font-medium">Knowledge Base</span>
            <span className="text-xs text-muted-foreground">Find guides</span>
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-heading text-base font-semibold">
              Recent Activity
            </h2>
            <Link
              to="/employee/tickets"
              className="text-xs text-primary hover:underline flex items-center gap-1"
            >
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="card-elevated rounded-xl overflow-hidden divide-y divide-border">
            {recentActivity.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 px-4 py-3.5 hover:bg-surface-2/40 transition-colors"
              >
                <div
                  className={`w-8 h-8 rounded-lg ${item.iconBg} flex items-center justify-center shrink-0`}
                >
                  <item.icon className={`w-4 h-4 ${item.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.id}</p>
                </div>
                <Badge
                  className={`text-xs border shrink-0 ${item.statusClass}`}
                >
                  {item.statusLabel}
                </Badge>
                <span className="text-xs text-muted-foreground shrink-0">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* AI Tip */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
                <Bot className="w-3.5 h-3.5 text-primary-foreground" />
              </div>
              <p className="font-semibold text-sm">Try the AI Assistant</p>
            </div>
            <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
              Ask anything — VPN issues, software installs, password resets. Most issues solved instantly.
            </p>
            <Button
              size="sm"
              className="w-full gradient-primary text-primary-foreground text-xs h-8"
              asChild
            >
              <Link to="/employee/ai-assistant">
                Start Chat <ArrowRight className="w-3 h-3 ml-1" />
              </Link>
            </Button>
          </div>

          {/* Open ticket alert */}
          <div className="rounded-xl border border-status-pending/20 bg-status-pending/5 p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-4 h-4 text-status-pending" />
              <p className="font-semibold text-sm">Open Ticket</p>
              <Badge className="bg-status-pending/15 text-status-pending border-status-pending/20 text-[10px] ml-auto">
                High
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mb-1">TKT-041</p>
            <p className="text-sm font-medium">VPN connection dropping</p>
            <div className="flex items-center gap-1 mt-2">
              <Clock className="w-3 h-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Opened 2h ago</span>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="w-full mt-3 h-8 text-xs border-border hover:border-primary/30"
              asChild
            >
              <Link to="/employee/tickets">
                View ticket <ChevronRight className="w-3 h-3 ml-1" />
              </Link>
            </Button>
          </div>

          {/* Stats mini */}
          <div className="card-elevated rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-primary" />
              <p className="font-semibold text-sm">Your Stats</p>
            </div>
            <div className="space-y-2.5">
              {[
                { label: "Avg resolution time", value: "1.8 days" },
                { label: "AI resolved", value: "62%" },
                { label: "Satisfaction", value: "4.8 / 5" },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{s.label}</span>
                  <span className="text-xs font-semibold text-foreground">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
