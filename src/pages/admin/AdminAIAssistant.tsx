import { Bot, MessageSquare, TrendingUp, Zap, Search, Settings } from "lucide-react";

const stats = [
  { label: "Questions Answered", value: "1,284", icon: MessageSquare, color: "text-primary" },
  { label: "Auto-resolved", value: "142", icon: Bot, color: "text-accent" },
  { label: "Satisfaction", value: "94.2%", icon: TrendingUp, color: "text-status-open" },
  { label: "Automations", value: "38", icon: Zap, color: "text-status-pending" },
];

const topics = [
  { topic: "VPN & Network Issues", count: 312, pct: 24 },
  { topic: "Password Resets", count: 284, pct: 22 },
  { topic: "Software Install", count: 196, pct: 15 },
  { topic: "Email Config", count: 168, pct: 13 },
  { topic: "Hardware Issues", count: 143, pct: 11 },
  { topic: "Access Requests", count: 181, pct: 14 },
];

export default function AdminAIAssistant() {
  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="font-heading text-2xl font-bold">AI Assistant Control Center</h1>
        <p className="text-muted-foreground text-sm mt-1">Monitor performance, configure responses, and manage AI behavior.</p>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="card-elevated rounded-xl p-5 border border-border">
            <s.icon className={`w-5 h-5 ${s.color} mb-3`} />
            <p className={`font-heading text-2xl font-bold stat-number ${s.color}`}>{s.value}</p>
            <p className="text-sm font-medium mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <div className="card-elevated rounded-xl border border-border overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <h3 className="font-heading font-semibold text-sm">Top Query Topics</h3>
            <Search className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="divide-y divide-border">
            {topics.map((t) => (
              <div key={t.topic} className="px-5 py-3.5 flex items-center gap-4">
                <span className="text-sm flex-1">{t.topic}</span>
                <div className="w-24 h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${t.pct}%` }} />
                </div>
                <span className="text-xs text-muted-foreground w-8 text-right">{t.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card-elevated rounded-xl border border-border p-5">
          <div className="flex items-center gap-2 mb-4">
            <Settings className="w-4 h-4 text-primary" />
            <h3 className="font-heading font-semibold text-sm">AI Configuration</h3>
          </div>
          <div className="space-y-4">
            {[
              { label: "Auto-resolve threshold", value: "High confidence (>90%)" },
              { label: "Escalation after", value: "3 failed attempts" },
              { label: "Knowledge base priority", value: "Internal docs first" },
              { label: "Response language", value: "English (US)" },
              { label: "Tone setting", value: "Professional & friendly" },
            ].map((cfg) => (
              <div key={cfg.label} className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{cfg.label}</span>
                <span className="text-xs font-semibold bg-muted border border-border rounded-lg px-2.5 py-1">{cfg.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
