import { BarChart3, TrendingUp, TrendingDown, Download } from "lucide-react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from "recharts";

const monthlyData = [
  { month: "Aug", tickets: 186, resolved: 164, aiRate: 88 },
  { month: "Sep", tickets: 204, resolved: 181, aiRate: 89 },
  { month: "Oct", tickets: 198, resolved: 178, aiRate: 90 },
  { month: "Nov", tickets: 222, resolved: 203, aiRate: 91 },
  { month: "Dec", tickets: 176, resolved: 162, aiRate: 92 },
  { month: "Jan", tickets: 238, resolved: 215, aiRate: 87 },
];

const deptPerf = [
  { dept: "Engineering", tickets: 88, aiResolved: 79 },
  { dept: "Sales", dept2: "Sales", tickets: 54, aiResolved: 49 },
  { dept: "HR", tickets: 28, aiResolved: 22 },
  { dept: "Finance", tickets: 31, aiResolved: 27 },
  { dept: "Design", tickets: 24, aiResolved: 22 },
];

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

const kpis = [
  { label: "Avg Resolution Time", value: "1.4h", trend: "-22%", up: true },
  { label: "First Response Time", value: "4 min", trend: "-35%", up: true },
  { label: "Employee Satisfaction", value: "94.2%", trend: "+5%", up: true },
  { label: "Tickets Reopened", value: "3.1%", trend: "-1.2%", up: true },
];

export default function AdminAnalytics() {
  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Analytics</h1>
          <p className="text-muted-foreground text-sm mt-1">Platform-wide performance insights and reporting.</p>
        </div>
        <button className="flex items-center gap-2 h-9 px-4 rounded-lg bg-muted border border-border text-sm font-medium hover:border-primary/30 transition-colors">
          <Download className="w-4 h-4" /> Export Report
        </button>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="card-elevated rounded-xl p-5 border border-border">
            <div className="flex items-center justify-between mb-2">
              <BarChart3 className="w-4 h-4 text-primary" />
              <span className={`flex items-center gap-0.5 text-xs font-semibold ${k.up ? "text-status-open" : "text-status-critical"}`}>
                {k.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {k.trend}
              </span>
            </div>
            <p className="font-heading text-2xl font-bold text-primary stat-number">{k.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{k.label}</p>
          </div>
        ))}
      </div>

      <div className="grid xl:grid-cols-2 gap-5">
        <div className="card-elevated rounded-xl p-5 border border-border">
          <h3 className="font-heading font-semibold text-sm mb-1">Monthly Ticket Volume</h3>
          <p className="text-xs text-muted-foreground mb-5">Tickets raised vs resolved over 6 months</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthlyData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(215 20% 55%)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(215 20% 55%)" }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11, color: "hsl(215 20% 55%)" }} iconType="circle" iconSize={6} />
              <Line type="monotone" dataKey="tickets" name="Raised" stroke="hsl(38 92% 50%)" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="resolved" name="Resolved" stroke="hsl(142 70% 45%)" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card-elevated rounded-xl p-5 border border-border">
          <h3 className="font-heading font-semibold text-sm mb-1">Department Performance</h3>
          <p className="text-xs text-muted-foreground mb-5">Ticket volume and AI resolution by dept</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={deptPerf} margin={{ top: 5, right: 5, bottom: 0, left: -20 }} barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" vertical={false} />
              <XAxis dataKey="dept" tick={{ fontSize: 10, fill: "hsl(215 20% 55%)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(215 20% 55%)" }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11, color: "hsl(215 20% 55%)" }} iconType="circle" iconSize={6} />
              <Bar dataKey="tickets" name="Total" fill="hsl(217 91% 60%)" radius={[3, 3, 0, 0]} />
              <Bar dataKey="aiResolved" name="AI Resolved" fill="hsl(142 70% 45%)" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
