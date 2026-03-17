import {
  Users, Ticket, Bot, TrendingUp, TrendingDown, Plus,
  Upload, UserPlus, Activity, CheckCircle2, Clock, AlertCircle,
  Wifi, MessageSquare, Star, ArrowUpRight,
} from "lucide-react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

/* ── Mock Data ── */
const metricCards = [
  {
    label: "Total Employees",
    value: "348",
    trend: "+12",
    trendUp: true,
    sub: "vs last month",
    icon: Users,
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
    glow: "bg-primary/5",
  },
  {
    label: "Open Tickets",
    value: "23",
    trend: "-8",
    trendUp: false,
    sub: "vs last week",
    icon: Ticket,
    color: "text-status-pending",
    bg: "bg-status-pending/10",
    border: "border-status-pending/20",
    glow: "bg-status-pending/5",
  },
  {
    label: "Resolved by AI",
    value: "142",
    trend: "+24",
    trendUp: true,
    sub: "this month",
    icon: Bot,
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/20",
    glow: "bg-accent/5",
  },
  {
    label: "AI Resolution Rate",
    value: "87%",
    trend: "+5%",
    trendUp: true,
    sub: "vs last month",
    icon: TrendingUp,
    color: "text-status-open",
    bg: "bg-status-open/10",
    border: "border-status-open/20",
    glow: "bg-status-open/5",
  },
];

const ticketTrendData = [
  { day: "Mon", total: 32, aiResolved: 28, manual: 4 },
  { day: "Tue", total: 45, aiResolved: 38, manual: 7 },
  { day: "Wed", total: 38, aiResolved: 33, manual: 5 },
  { day: "Thu", total: 52, aiResolved: 44, manual: 8 },
  { day: "Fri", total: 41, aiResolved: 36, manual: 5 },
  { day: "Sat", total: 18, aiResolved: 16, manual: 2 },
  { day: "Sun", total: 12, aiResolved: 11, manual: 1 },
];

const aiVsManualData = [
  { month: "Aug", ai: 98, manual: 34 },
  { month: "Sep", ai: 112, manual: 29 },
  { month: "Oct", ai: 128, manual: 22 },
  { month: "Nov", ai: 135, manual: 18 },
  { month: "Dec", ai: 142, manual: 14 },
  { month: "Jan", ai: 158, manual: 11 },
];

const deptData = [
  { name: "Engineering", value: 38, color: "hsl(217 91% 60%)" },
  { name: "HR", value: 15, color: "hsl(191 85% 52%)" },
  { name: "Finance", value: 12, color: "hsl(142 70% 45%)" },
  { name: "Sales", value: 22, color: "hsl(38 92% 50%)" },
  { name: "Design", value: 13, color: "hsl(271 81% 60%)" },
];

const activities = [
  { id: 1, icon: Wifi, iconBg: "bg-blue-500/10", iconColor: "text-blue-400", text: "John raised VPN issue", sub: "TKT-201 · Engineering", time: "2m ago", badge: "New", badgeCls: "bg-primary/15 text-primary border-primary/20" },
  { id: 2, icon: Bot, iconBg: "bg-accent/10", iconColor: "text-accent", text: "Ticket resolved by AI", sub: "TKT-200 · Password reset", time: "8m ago", badge: "Resolved", badgeCls: "bg-status-open/15 text-status-open border-status-open/20" },
  { id: 3, icon: UserPlus, iconBg: "bg-status-open/10", iconColor: "text-status-open", text: "New employee added", sub: "Priya Sharma · Design", time: "15m ago", badge: "Added", badgeCls: "bg-status-open/15 text-status-open border-status-open/20" },
  { id: 4, icon: AlertCircle, iconBg: "bg-status-critical/10", iconColor: "text-status-critical", text: "SLA breach warning", sub: "TKT-198 · 45 min remaining", time: "20m ago", badge: "Urgent", badgeCls: "bg-status-critical/15 text-status-critical border-status-critical/20" },
  { id: 5, icon: CheckCircle2, iconBg: "bg-status-open/10", iconColor: "text-status-open", text: "Batch of 8 tickets closed", sub: "Auto-resolved by AI", time: "1h ago", badge: "Batch", badgeCls: "bg-muted/60 text-muted-foreground border-border" },
  { id: 6, icon: MessageSquare, iconBg: "bg-primary/10", iconColor: "text-primary", text: "AI answered 24 questions", sub: "Knowledge Base queries", time: "2h ago", badge: "AI", badgeCls: "bg-primary/15 text-primary border-primary/20" },
];

const aiPerformance = [
  { label: "Questions Answered", value: "1,284", icon: MessageSquare, color: "text-primary", sub: "+18% this week" },
  { label: "Auto-resolved Tickets", value: "142", icon: Bot, color: "text-accent", sub: "+24 this month" },
  { label: "Satisfaction Rate", value: "94.2%", icon: Star, color: "text-status-open", sub: "Employee rating" },
  { label: "Improvement Rate", value: "+12%", icon: TrendingUp, color: "text-primary", sub: "vs last month" },
];

const integrations = [
  { name: "Google Workspace", status: "connected", color: "text-status-open", dot: "bg-status-open", desc: "Mail, Drive, Calendar" },
  { name: "Slack", status: "not connected", color: "text-muted-foreground", dot: "bg-muted-foreground", desc: "Team messaging" },
  { name: "Email System", status: "active", color: "text-status-open", dot: "bg-status-open", desc: "SMTP · 3 inboxes" },
  { name: "Microsoft 365", status: "not connected", color: "text-muted-foreground", dot: "bg-muted-foreground", desc: "Office suite" },
  { name: "Jira", status: "active", color: "text-status-open", dot: "bg-status-open", desc: "Issue tracking" },
];

/* ── Custom Tooltip ── */
function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="card-elevated rounded-lg px-3 py-2 text-xs border border-border shadow-xl">
      <p className="font-semibold mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: <span className="font-semibold">{p.value}</span>
        </p>
      ))}
    </div>
  );
}

export default function AdminHome() {
  return (
    <div className="space-y-6 max-w-[1400px]">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">
            Good morning, Sarah 👋
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Here's your company-wide IT support overview.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted border border-border rounded-lg px-3 py-2 shrink-0">
          <Clock className="w-3.5 h-3.5" />
          Mon, Jan 15 · 09:41 AM
        </div>
      </div>

      {/* ── METRIC CARDS ── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {metricCards.map((card) => (
          <div
            key={card.label}
            className={`card-elevated rounded-xl p-5 border ${card.border} ${card.glow} hover:-translate-y-0.5 transition-all duration-200`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                card.trendUp
                  ? "bg-status-open/10 text-status-open"
                  : "bg-status-critical/10 text-status-critical"
              }`}>
                {card.trendUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {card.trend}
              </div>
            </div>
            <p className={`font-heading text-3xl font-bold ${card.color} stat-number`}>{card.value}</p>
            <p className="text-sm font-medium mt-0.5">{card.label}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{card.sub}</p>
          </div>
        ))}
      </div>

      {/* ── CHARTS ROW ── */}
      <div className="grid xl:grid-cols-3 gap-5">
        {/* Ticket Trends – line chart */}
        <div className="xl:col-span-2 card-elevated rounded-xl p-5 border border-border">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-heading font-semibold text-sm">Ticket Trends</h3>
              <p className="text-xs text-muted-foreground mt-0.5">This week · daily volume</p>
            </div>
            <span className="text-xs text-muted-foreground bg-muted border border-border rounded-lg px-2.5 py-1">Last 7 Days</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={ticketTrendData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(215 20% 55%)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(215 20% 55%)" }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 11, color: "hsl(215 20% 55%)" }}
                iconType="circle"
                iconSize={6}
              />
              <Line type="monotone" dataKey="total" name="Total" stroke="hsl(217 91% 60%)" strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} />
              <Line type="monotone" dataKey="aiResolved" name="AI Resolved" stroke="hsl(191 85% 52%)" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
              <Line type="monotone" dataKey="manual" name="Manual" stroke="hsl(38 92% 50%)" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Dept distribution – pie */}
        <div className="card-elevated rounded-xl p-5 border border-border">
          <div className="mb-4">
            <h3 className="font-heading font-semibold text-sm">Department Tickets</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Distribution this month</p>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie
                data={deptData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={65}
                paddingAngle={3}
                dataKey="value"
              >
                {deptData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) =>
                  active && payload?.[0] ? (
                    <div className="card-elevated rounded-lg px-3 py-2 text-xs border border-border">
                      <p className="font-semibold">{payload[0].name}</p>
                      <p style={{ color: payload[0].payload.color }}>{payload[0].value} tickets</p>
                    </div>
                  ) : null
                }
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {deptData.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: d.color }} />
                  <span className="text-muted-foreground">{d.name}</span>
                </div>
                <span className="font-semibold">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI vs Manual bar */}
      <div className="card-elevated rounded-xl p-5 border border-border">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-heading font-semibold text-sm">AI vs Manual Resolution</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Last 6 months · ticket count</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <span className="w-2.5 h-2.5 rounded-sm" style={{ background: "hsl(217 91% 60%)" }} />
              AI Resolved
            </span>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <span className="w-2.5 h-2.5 rounded-sm" style={{ background: "hsl(38 92% 50%)" }} />
              Manual
            </span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={aiVsManualData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }} barSize={22}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(215 20% 55%)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "hsl(215 20% 55%)" }} axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTooltip />} />
            <Bar dataKey="ai" name="AI" fill="hsl(217 91% 60%)" radius={[3, 3, 0, 0]} />
            <Bar dataKey="manual" name="Manual" fill="hsl(38 92% 50%)" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ── BOTTOM ROW ── */}
      <div className="grid xl:grid-cols-3 gap-5">
        {/* Activity Feed */}
        <div className="xl:col-span-2 card-elevated rounded-xl border border-border overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div>
              <h3 className="font-heading font-semibold text-sm">Live Activity Feed</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Real-time platform events</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-status-open">
              <span className="w-2 h-2 rounded-full bg-status-open animate-pulse" />
              Live
            </div>
          </div>
          <div className="divide-y divide-border">
            {activities.map((item) => (
              <div key={item.id} className="flex items-center gap-3 px-5 py-3.5 hover:bg-muted/30 transition-colors">
                <div className={`w-8 h-8 rounded-lg ${item.iconBg} flex items-center justify-center shrink-0`}>
                  <item.icon className={`w-4 h-4 ${item.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.text}</p>
                  <p className="text-xs text-muted-foreground truncate">{item.sub}</p>
                </div>
                <span className={`text-[10px] font-semibold border px-2 py-0.5 rounded-full shrink-0 ${item.badgeCls}`}>
                  {item.badge}
                </span>
                <span className="text-xs text-muted-foreground shrink-0">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Quick Actions */}
          <div className="card-elevated rounded-xl border border-border p-5">
            <h3 className="font-heading font-semibold text-sm mb-4">Quick Actions</h3>
            <div className="space-y-2.5">
              <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg bg-primary/10 border border-primary/20 hover:bg-primary/15 hover:border-primary/30 transition-all text-left group">
                <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Plus className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium">Create Ticket</p>
                  <p className="text-xs text-muted-foreground">New support request</p>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-primary ml-auto" />
              </button>

              <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg bg-accent/10 border border-accent/20 hover:bg-accent/15 hover:border-accent/30 transition-all text-left group">
                <div className="w-7 h-7 rounded-lg bg-accent/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Upload className="w-3.5 h-3.5 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-medium">Upload Document</p>
                  <p className="text-xs text-muted-foreground">Add to knowledge base</p>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-accent ml-auto" />
              </button>

              <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg bg-status-open/10 border border-status-open/20 hover:bg-status-open/15 hover:border-status-open/30 transition-all text-left group">
                <div className="w-7 h-7 rounded-lg bg-status-open/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <UserPlus className="w-3.5 h-3.5 text-status-open" />
                </div>
                <div>
                  <p className="text-sm font-medium">Invite Employee</p>
                  <p className="text-xs text-muted-foreground">Send onboarding invite</p>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-status-open ml-auto" />
              </button>
            </div>
          </div>

          {/* System Health */}
          <div className="card-elevated rounded-xl border border-border p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-semibold text-sm">System Health</h3>
              <span className="text-xs text-status-open font-medium flex items-center gap-1">
                <Activity className="w-3 h-3" /> All Systems
              </span>
            </div>
            <div className="space-y-3">
              {integrations.map((intg) => (
                <div key={intg.name} className="flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${intg.dot} ${intg.status !== "not connected" ? "animate-pulse" : "opacity-40"}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">{intg.name}</p>
                    <p className="text-[10px] text-muted-foreground">{intg.desc}</p>
                  </div>
                  <span className={`text-[10px] font-semibold capitalize ${intg.color}`}>
                    {intg.status === "not connected" ? "Disconnected" : intg.status.charAt(0).toUpperCase() + intg.status.slice(1)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── AI PERFORMANCE PANEL ── */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-heading font-semibold">AI Performance</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Real-time intelligence metrics</p>
          </div>
          <span className="text-xs text-muted-foreground">Last 30 days</span>
        </div>
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {aiPerformance.map((item) => (
            <div key={item.label} className="card-elevated rounded-xl p-5 border border-border hover:-translate-y-0.5 transition-all duration-200 group">
              <div className="flex items-center justify-between mb-3">
                <item.icon className={`w-5 h-5 ${item.color}`} />
                <span className="text-[10px] text-status-open bg-status-open/10 border border-status-open/20 rounded-full px-2 py-0.5 font-semibold">
                  ↑ Active
                </span>
              </div>
              <p className={`font-heading text-2xl font-bold stat-number ${item.color}`}>{item.value}</p>
              <p className="text-sm font-medium mt-0.5">{item.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
