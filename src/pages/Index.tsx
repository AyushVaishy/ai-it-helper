import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bot, LayoutDashboard, Ticket, Users, BarChart3,
  Settings, Bell, Search, Menu, X, ChevronRight,
  LogOut, Shield, TrendingUp, Clock, CheckCircle2,
  AlertCircle, Zap, Globe, User, Plus,
  ArrowRight, Activity,
} from "lucide-react";

/* ─── Sidebar nav ─── */
const adminNav = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/tickets", label: "Tickets", icon: Ticket, badge: "12" },
  { to: "/dashboard/users", label: "Team", icon: Users },
  { to: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/dashboard/ai-config", label: "AI Config", icon: Bot },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
];

/* ─── Dummy data ─── */
const kpis = [
  { label: "Total Tickets", value: "1,284", delta: "+18%", trend: "up", icon: Ticket, color: "text-primary", bg: "bg-primary/10", border: "border-primary/20" },
  { label: "AI Resolved", value: "896", delta: "+24%", trend: "up", icon: Bot, color: "text-accent", bg: "bg-accent/10", border: "border-accent/20" },
  { label: "Avg Response", value: "1.8 min", delta: "-32%", trend: "up", icon: Clock, color: "text-status-open", bg: "bg-status-open/10", border: "border-status-open/20" },
  { label: "Active Employees", value: "342", delta: "+5%", trend: "up", icon: Users, color: "text-status-pending", bg: "bg-status-pending/10", border: "border-status-pending/20" },
];

const recentTickets = [
  { id: "TKT-041", user: "Alex Johnson", dept: "Engineering", issue: "VPN connection dropping", status: "open", priority: "high", time: "2m ago" },
  { id: "TKT-040", user: "Sarah Kim", dept: "Design", issue: "Figma license expired", status: "in-progress", priority: "medium", time: "14m ago" },
  { id: "TKT-039", user: "David Park", dept: "Marketing", issue: "Google Analytics access", status: "open", priority: "low", time: "31m ago" },
  { id: "TKT-038", user: "Maya Torres", dept: "HR", issue: "Unable to access payroll system", status: "in-progress", priority: "high", time: "1h ago" },
  { id: "TKT-037", user: "James Lee", dept: "Sales", issue: "Salesforce sync broken", status: "resolved", priority: "medium", time: "2h ago" },
];

const aiActivity = [
  { text: "AI resolved VPN setup query", user: "Alex Johnson", time: "2m ago", type: "resolve" },
  { text: "Ticket auto-created from chat", user: "Sarah Kim", time: "14m ago", type: "ticket" },
  { text: "Knowledge base answer matched", user: "Tom Nguyen", time: "28m ago", type: "kb" },
  { text: "Escalated to IT: hardware issue", user: "Maya Torres", time: "1h ago", type: "escalate" },
];

const statusBadge: Record<string, string> = {
  open: "bg-status-pending/15 text-status-pending border-status-pending/20",
  "in-progress": "bg-primary/15 text-primary border-primary/20",
  resolved: "bg-status-open/15 text-status-open border-status-open/20",
};
const statusDot: Record<string, string> = {
  open: "bg-status-pending",
  "in-progress": "bg-primary",
  resolved: "bg-status-open",
};
const priorityBadge: Record<string, string> = {
  high: "bg-status-pending/15 text-status-pending border-status-pending/20",
  medium: "bg-primary/15 text-primary border-primary/20",
  low: "bg-muted/50 text-muted-foreground border-border",
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex w-full">
      {/* ── Sidebar ── */}
      <aside
        className={`${sidebarOpen ? "w-[220px]" : "w-[60px]"} transition-all duration-300 bg-sidebar flex flex-col border-r border-sidebar-border shrink-0`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-sidebar-border overflow-hidden">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-primary-foreground" />
            </div>
            {sidebarOpen && (
              <div className="min-w-0">
                <p className="font-heading font-bold text-sm text-foreground leading-none truncate">AI IT Support</p>
                <p className="text-xs text-muted-foreground mt-0.5">Admin Portal</p>
              </div>
            )}
          </div>
        </div>

        {sidebarOpen && (
          <div className="px-4 pt-4 pb-1">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">Menu</span>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 py-2 px-2 space-y-0.5">
          {adminNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              title={!sidebarOpen ? item.label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all relative group ${
                  isActive
                    ? "bg-primary/15 text-primary"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r bg-primary" />}
                  <item.icon className={`w-4 h-4 shrink-0 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                  {sidebarOpen && (
                    <>
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge && (
                        <Badge className="h-5 min-w-5 px-1 flex items-center justify-center text-[10px] bg-status-pending text-background border-0 font-bold">
                          {item.badge}
                        </Badge>
                      )}
                    </>
                  )}
                  {!sidebarOpen && item.badge && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-status-pending" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-sidebar-border">
          {sidebarOpen ? (
            <div className="flex items-center gap-3 px-1">
              <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground shrink-0">
                JA
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate leading-none">John Admin</p>
                <p className="text-xs text-muted-foreground mt-0.5 truncate">IT Administrator</p>
              </div>
              <button onClick={() => navigate("/login")} title="Sign out">
                <LogOut className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors cursor-pointer" />
              </button>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground">JA</div>
            </div>
          )}
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 border-b border-border bg-card/60 backdrop-blur-sm flex items-center px-5 gap-4 shrink-0 sticky top-0 z-20">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-8 h-8 rounded-lg hover:bg-surface-2 flex items-center justify-center text-muted-foreground hover:text-foreground transition-all"
          >
            <Menu className="w-4 h-4" />
          </button>

          <div className="hidden sm:block">
            <h2 className="font-heading font-semibold text-sm leading-none">Admin Dashboard</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Overview & system health</p>
          </div>

          <div className="flex-1 max-w-sm ml-4">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search tickets, users..."
                className="w-full h-8 pl-8 pr-4 rounded-lg bg-surface-2 border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Button size="sm" className="gradient-primary text-primary-foreground font-semibold hidden md:flex h-8 text-xs px-3">
              <Plus className="w-3.5 h-3.5 mr-1.5" /> New Ticket
            </Button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="w-8 h-8 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-all"
              >
                <Bell className="w-4 h-4" />
              </button>
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-status-pending text-[9px] font-bold text-background flex items-center justify-center">3</span>
              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 card-elevated rounded-xl overflow-hidden shadow-2xl z-50">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                    <p className="font-semibold text-sm">Notifications</p>
                    <button onClick={() => setNotifOpen(false)}><X className="w-4 h-4 text-muted-foreground" /></button>
                  </div>
                  {[
                    { text: "12 open tickets need attention", time: "5m ago", unread: true },
                    { text: "TKT-038: Escalated — high priority", time: "1h ago", unread: true },
                    { text: "Weekly report ready to review", time: "3h ago", unread: true },
                  ].map((n, i) => (
                    <div key={i} className="px-4 py-3 border-b border-border last:border-0 hover:bg-surface-2/50 cursor-pointer">
                      <div className="flex items-start gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                        <div>
                          <p className="text-xs leading-relaxed">{n.text}</p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">{n.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6 space-y-6">

          {/* Welcome row */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-heading text-2xl font-bold">Good morning, John 👋</h1>
              <p className="text-muted-foreground text-sm mt-0.5">Here's your IT operations overview for today.</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-xs text-status-open bg-status-open/10 border border-status-open/20 rounded-lg px-3 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-status-open animate-pulse" />
                All systems operational
              </div>
              <div className="text-xs text-muted-foreground bg-surface-2 border border-border rounded-lg px-3 py-1.5">
                <Clock className="w-3.5 h-3.5 inline mr-1" />
                Mon, Jan 15 · 09:41 AM
              </div>
            </div>
          </div>

          {/* KPI row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((k) => (
              <div key={k.label} className={`card-elevated rounded-xl p-5 border ${k.border}`}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl ${k.bg} flex items-center justify-center`}>
                    <k.icon className={`w-5 h-5 ${k.color}`} />
                  </div>
                  <span className="text-xs font-semibold text-status-open bg-status-open/10 border border-status-open/20 rounded-md px-1.5 py-0.5">
                    {k.delta}
                  </span>
                </div>
                <p className="stat-number text-2xl text-foreground">{k.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{k.label}</p>
              </div>
            ))}
          </div>

          {/* Main grid */}
          <div className="grid lg:grid-cols-3 gap-5">
            {/* Recent Tickets (2/3) */}
            <div className="lg:col-span-2 card-elevated rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-surface-2/30">
                <div>
                  <p className="font-heading font-semibold text-sm">Recent Tickets</p>
                  <p className="text-xs text-muted-foreground">Latest employee support requests</p>
                </div>
                <Button size="sm" variant="outline" className="h-7 text-xs border-border hover:border-primary/40">
                  View all <ChevronRight className="w-3 h-3 ml-1" />
                </Button>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    {["ID", "Employee", "Issue", "Priority", "Status", "Time"].map((h) => (
                      <th key={h} className="text-left px-4 py-3 text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentTickets.map((t) => (
                    <tr key={t.id} className="hover:bg-surface-2/30 transition-colors cursor-pointer">
                      <td className="px-4 py-3.5">
                        <span className="font-mono text-[11px] text-muted-foreground">{t.id}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center text-[10px] font-bold text-primary shrink-0">
                            {t.user.split(" ").map(n => n[0]).join("")}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-medium truncate">{t.user}</p>
                            <p className="text-[10px] text-muted-foreground">{t.dept}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 max-w-[160px]">
                        <p className="text-xs truncate">{t.issue}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge className={`text-[10px] border ${priorityBadge[t.priority]}`}>
                          {t.priority.charAt(0).toUpperCase() + t.priority.slice(1)}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${statusDot[t.status]}`} />
                          <span className="text-xs capitalize">{t.status}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="text-[10px] text-muted-foreground">{t.time}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Right column */}
            <div className="space-y-4">
              {/* AI Activity */}
              <div className="card-elevated rounded-xl overflow-hidden">
                <div className="px-4 py-3.5 border-b border-border bg-surface-2/30 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg gradient-primary flex items-center justify-center">
                    <Activity className="w-3 h-3 text-primary-foreground" />
                  </div>
                  <p className="font-heading font-semibold text-sm">AI Activity</p>
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-status-open animate-pulse" />
                </div>
                <div className="divide-y divide-border">
                  {aiActivity.map((a, i) => (
                    <div key={i} className="px-4 py-3 hover:bg-surface-2/30 transition-colors">
                      <p className="text-xs font-medium leading-snug">{a.text}</p>
                      <div className="flex items-center justify-between mt-1">
                        <p className="text-[10px] text-muted-foreground">{a.user}</p>
                        <p className="text-[10px] text-muted-foreground">{a.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick stats */}
              <div className="card-elevated rounded-xl p-4">
                <p className="font-heading font-semibold text-sm mb-4">Resolution Rates</p>
                {[
                  { label: "AI Auto-Resolved", value: 70, color: "bg-primary" },
                  { label: "IT Team Resolved", value: 22, color: "bg-accent" },
                  { label: "Pending", value: 8, color: "bg-status-pending" },
                ].map((s) => (
                  <div key={s.label} className="mb-3 last:mb-0">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-muted-foreground">{s.label}</span>
                      <span className="text-xs font-semibold">{s.value}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-surface-3 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${s.color}`}
                        style={{ width: `${s.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick actions */}
              <div className="card-elevated rounded-xl p-4">
                <p className="font-heading font-semibold text-sm mb-3">Quick Actions</p>
                <div className="space-y-2">
                  {[
                    { label: "Create Manual Ticket", icon: Plus, to: "#" },
                    { label: "View All Analytics", icon: BarChart3, to: "#" },
                    { label: "Manage IT Team", icon: Users, to: "#" },
                    { label: "AI Configuration", icon: Bot, to: "#" },
                  ].map((a) => (
                    <button
                      key={a.label}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm hover:bg-surface-2 transition-colors text-left group"
                    >
                      <a.icon className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                      <span className="text-muted-foreground group-hover:text-foreground transition-colors">{a.label}</span>
                      <ChevronRight className="w-3 h-3 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom row */}
          <div className="grid lg:grid-cols-3 gap-4">
            {[
              { icon: Zap, title: "Automation Rules", desc: "8 active workflows running", color: "text-primary", bg: "bg-primary/8" },
              { icon: Globe, title: "Connected Tools", desc: "Google Workspace, Slack, Jira", color: "text-accent", bg: "bg-accent/8" },
              { icon: Shield, title: "Security Status", desc: "All endpoints protected", color: "text-status-open", bg: "bg-status-open/8" },
            ].map((item) => (
              <div key={item.title} className="card-elevated rounded-xl p-5 hover:border-primary/30 transition-all cursor-pointer group">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-9 h-9 rounded-xl ${item.bg} flex items-center justify-center`}>
                    <item.icon className={`w-4 h-4 ${item.color}`} />
                  </div>
                  <p className="font-heading font-semibold text-sm">{item.title}</p>
                  <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Footer hint */}
          <div className="rounded-xl border border-primary/15 bg-primary/5 px-5 py-4 flex items-center gap-4">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold">Full Admin Dashboard Coming Soon</p>
              <p className="text-xs text-muted-foreground mt-0.5">Ticket management, user roles, AI training, and full analytics are in the extended admin module.</p>
            </div>
            <Link to="/employee" className="text-xs text-primary hover:underline flex items-center gap-1 shrink-0">
              View Employee Portal <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
